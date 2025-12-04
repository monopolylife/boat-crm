"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/ui/icons"

interface SubscriptionButtonProps {
    isPro: boolean
    stripeCustomerId?: string
}

export function SubscriptionButton({
    isPro,
    stripeCustomerId,
}: SubscriptionButtonProps) {
    const [isLoading, setIsLoading] = React.useState<boolean>(false)

    const onClick = async () => {
        setIsLoading(true)

        try {
            const response = await fetch("/api/stripe/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    priceId: "price_1234567890", // Replace with actual price ID from env or config
                }),
            })

            if (!response.ok) {
                throw new Error("Something went wrong")
            }

            const { url } = await response.json()
            window.location.href = url
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Button onClick={onClick} disabled={isLoading}>
            {isLoading && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
            {isPro ? "Manage Subscription" : "Upgrade to Pro"}
        </Button>
    )
}
