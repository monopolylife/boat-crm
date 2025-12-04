import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { updateUserPlan } from "@/lib/plan"

const boatSchema = z.object({
    name: z.string(),
    type: z.enum(["YACHT", "SPEEDBOAT", "CATAMARAN", "SAILBOAT", "OTHER"]),
    length: z.number(),
    capacity: z.number(),
    marina: z.string(),
    city: z.string(),
    description: z.string(),
    photos: z.array(z.object({ url: z.string() })),
    pricing: z.array(z.object({
        duration: z.string(),
        price: z.number(),
        isActive: z.boolean()
    }))
})

export async function POST(req: Request) {
    try {
        const session = (await getServerSession(authOptions)) as any;

        if (!session?.user?.id || session.user.role !== "OWNER") {
            return new NextResponse("Unauthorized", { status: 401 })
        }

        const body = await req.json()
        const { name, type, length, capacity, marina, city, description, photos, pricing } = boatSchema.parse(body)

        const boat = await prisma.boat.create({
            data: {
                ownerId: session.user.id,
                name,
                type,
                length,
                capacity,
                marina,
                city,
                description,
                photos: {
                    create: photos.map(p => ({ url: p.url }))
                },
                pricing: {
                    create: pricing.map(p => ({
                        duration: p.duration,
                        price: p.price,
                        isActive: p.isActive
                    }))
                }
            }
        })



        // Recalculate and update owner's plan
        await updateUserPlan(session.user.id)

        return NextResponse.json(boat)
    } catch (error) {
        console.error("[BOATS_POST]", error)
        return new NextResponse("Internal Error", { status: 500 })
    }
}

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const city = searchParams.get("city")
        const capacity = searchParams.get("capacity")

        // Basic filtering logic for now
        const boats = await prisma.boat.findMany({
            where: {
                ...(city ? { city: { contains: city } } : {}),
                ...(capacity ? { capacity: { gte: parseInt(capacity) } } : {})
            },
            include: {
                photos: true,
                pricing: true
            }
        })

        return NextResponse.json(boats)
    } catch (error) {
        console.error("[BOATS_GET]", error)
        return new NextResponse("Internal Error", { status: 500 })
    }
}
