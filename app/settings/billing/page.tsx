import { redirect } from "next/navigation"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { SubscriptionButton } from "@/components/billing/subscription-button"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default async function BillingPage() {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
        redirect("/auth/login")
    }

    const user = await prisma.user.findUnique({
        where: {
            id: session.user.id,
        },
    })

    // Simple check for pro status based on subscriptionStatus
    const isPro = user?.subscriptionStatus === "ACTIVE" || user?.subscriptionStatus === "TRIALING"

    return (
        <div className="container grid items-start gap-8 py-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Billing</h1>
                <p className="text-muted-foreground">
                    Manage your subscription and billing details.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Subscription Plan</CardTitle>
                    <CardDescription>
                        You are currently on the <strong>{isPro ? "Pro" : "Free"}</strong> plan.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-1">
                        <div>
                            {isPro
                                ? "Your subscription is active."
                                : "Upgrade to unlock all features."}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {isPro
                                ? "You have access to all features."
                                : "Start your 7-day free trial, then $29/month."}
                        </div>
                    </div>
                    <SubscriptionButton isPro={isPro} stripeCustomerId={user?.stripeCustomerId || undefined} />
                </CardContent>
            </Card>
        </div>
    )
}
