import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default async function InventoryPage() {
    const session = await getServerSession(authOptions)

    const boats = await prisma.boat.findMany({
        include: {
            photos: true,
            pricing: true,
            owner: {
                select: {
                    name: true,
                    email: true,
                    phone: true
                }
            }
        }
    })

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Boat Inventory</h1>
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
                            <CardDescription>{boat.type} • {boat.length}ft • {boat.capacity} ppl</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">{boat.city}, {boat.marina}</p>
                            <div className="text-sm font-medium">
                                Starting at ${boat.pricing.find(p => p.isActive)?.price || "N/A"}
                            </div>
                            <Button className="w-full" variant="outline">
                                Contact Owner
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
