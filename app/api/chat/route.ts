import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"
import { z } from "zod"
import { prisma } from "@/lib/prisma"

export const maxDuration = 30

export async function POST(req: Request) {
    const { messages } = await req.json()

    const result = streamText({
        model: openai("gpt-4o"),
        messages,
        system: `You are a professional boat broker assistant. Your goal is to help brokers find the perfect boat for their clients.
    You have access to a database of boats.
    Always be polite, professional, and helpful.
    If the user asks for a boat, use the 'searchBoats' tool to find matches.
    Ask clarifying questions if you don't have enough information (e.g., location, capacity, budget).
    When you find boats, present them clearly with their name, type, price, and a link or ID to contact the owner.
    If no boats match, suggest alternatives or ask to broaden the search.`,
        tools: {
            searchBoats: {
                description: "Search for boats based on criteria",
                inputSchema: z.object({
                    location: z.string().optional().describe("City or marina"),
                    capacity: z.number().optional().describe("Minimum number of people"),
                    type: z.enum(["YACHT", "SPEEDBOAT", "CATAMARAN", "SAILBOAT", "OTHER"]).optional(),
                    maxPrice: z.number().optional().describe("Maximum price budget"),
                }),
                execute: async ({ location, capacity, type, maxPrice }: any) => {
                    const boats = await prisma.boat.findMany({
                        where: {
                            ...(location ? {
                                OR: [
                                    { city: { contains: location } },
                                    { marina: { contains: location } }
                                ]
                            } : {}),
                            ...(capacity ? { capacity: { gte: capacity } } : {}),
                            ...(type ? { type } : {}),
                            // Price filtering is complex due to the relation, simplifying for now or fetching all and filtering
                        },
                        include: {
                            pricing: true,
                            photos: true
                        },
                        take: 5
                    })

                    return boats.map(b => ({
                        id: b.id,
                        name: b.name,
                        type: b.type,
                        capacity: b.capacity,
                        location: `${b.city}, ${b.marina}`,
                        price: b.pricing.find(p => p.isActive)?.price || "N/A",
                        image: b.photos[0]?.url
                    }))
                },
            },
        },
    })

    return result.toTextStreamResponse()
}
