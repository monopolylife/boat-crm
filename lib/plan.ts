import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export const PLANS = {
    BASIC: {
        name: "BASIC",
        priceId: process.env.STRIPE_PRICE_BASIC || "price_basic_placeholder",
        price: 29,
        limit: 1,
    },
    STANDARD: {
        name: "STANDARD",
        priceId: process.env.STRIPE_PRICE_STANDARD || "price_standard_placeholder",
        price: 39,
        limit: 5,
    },
    PREMIUM: {
        name: "PREMIUM",
        priceId: process.env.STRIPE_PRICE_PREMIUM || "price_premium_placeholder",
        price: 49,
        limit: Infinity,
    },
};

export function getPlanForCount(count: number) {
    if (count <= 1) return PLANS.BASIC;
    if (count <= 5) return PLANS.STANDARD;
    return PLANS.PREMIUM;
}

export async function updateUserPlan(userId: string) {
    const boatCount = await prisma.boat.count({
        where: { ownerId: userId },
    });

    const newPlan = getPlanForCount(boatCount);

    // Update user in DB
    const user = await prisma.user.update({
        where: { id: userId },
        data: { planLevel: newPlan.name },
    });

    // Update Stripe subscription if exists
    if (user.stripeCustomerId && user.subscriptionId) {
        try {
            const subscription = await stripe.subscriptions.retrieve(user.subscriptionId);
            const subscriptionItemId = subscription.items.data[0].id;

            await stripe.subscriptions.update(user.subscriptionId, {
                items: [
                    {
                        id: subscriptionItemId,
                        price: newPlan.priceId,
                    },
                ],
                proration_behavior: "create_prorations",
            });
        } catch (error) {
            console.error("Error updating Stripe subscription:", error);
        }
    }

    return newPlan;
}
