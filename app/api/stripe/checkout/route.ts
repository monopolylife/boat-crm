import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { stripe } from "@/lib/stripe"
import { prisma } from "@/lib/prisma"

const billingUrl = process.env.NEXT_PUBLIC_APP_URL + "/settings/billing"

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions)

        if (!session?.user || !session?.user.email) {
            return new NextResponse("Unauthorized", { status: 401 })
        }

        const { priceId } = await req.json()

        const stripeSession = await stripe.checkout.sessions.create({
            success_url: billingUrl,
            cancel_url: billingUrl,
            payment_method_types: ["card"],
            mode: "subscription",
            billing_address_collection: "auto",
            customer_email: session.user.email,
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            subscription_data: {
                trial_period_days: 7,
                metadata: {
                    userId: session.user.id,
                },
            },
            metadata: {
                userId: session.user.id,
            },
        })

        return NextResponse.json({ url: stripeSession.url })
    } catch (error) {
        console.error("Stripe Checkout Error:", error)
        return new NextResponse("Internal Error", { status: 500 })
    }
}
