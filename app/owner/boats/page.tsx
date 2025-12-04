import Link from "next/link"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default async function BoatsPage() {
    const session = await getServerSession(authOptions)

    const boats = await prisma.boat.findMany({
        where: {
            ownerId: session?.user.id
        },
        include: {
            photos: true
        }
    })

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">My Boats</h1>
                <Link href="/owner/boats/new">
                    <Button>Add New Boat</Button>
                </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {boats.map((boat) => (
                    <Card key={boat.id}>
                        <div className="aspect-video w-full bg-gray-100 relative overflow-hidden rounded-t-lg">
                            {boat.photos[0] && (
                                <img
                                    src={boat.photos[0].url}
                                    alt={boat.name}
                                    className="object-cover w-full h-full"
                                />
                            )}
                        </div>
                        <CardHeader>
                            <CardTitle>{boat.name}</CardTitle>
                            <CardDescription>{boat.type} • {boat.length}ft</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{boat.city}, {boat.marina}</p>
                        </CardContent>
                    </Card>
                ))}
                {boats.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No boats found. Create your first listing!
                    </div>
                )}
            </div>
        </div>
    )
}
