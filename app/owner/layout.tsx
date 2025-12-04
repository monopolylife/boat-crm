import Link from "next/link"
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { Icons } from "@/components/ui/icons"

export default async function OwnerLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "OWNER") {
        redirect("/auth/login")
    }

    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <aside className="w-full md:w-64 bg-zinc-900 text-white p-6 md:min-h-screen">
                <div className="flex items-center gap-2 mb-8">
                    <Icons.sun className="h-6 w-6" />
                    <span className="text-xl font-bold">Boat CRM</span>
                </div>
                <nav className="space-y-2">
                    <Link
                        href="/owner/dashboard"
                        className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-zinc-800 transition-colors"
                    >
                        <Icons.sun className="h-4 w-4" />
                        Dashboard
                    </Link>
                    <Link
                        href="/owner/boats"
                        className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-zinc-800 transition-colors"
                    >
                        <Icons.sun className="h-4 w-4" />
                        My Boats
                    </Link>
                    <Link
                        href="/owner/calendar"
                        className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-zinc-800 transition-colors"
                    >
                        <Icons.sun className="h-4 w-4" />
                        Calendar
                    </Link>
                    <Link
                        href="/settings/billing"
                        className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-zinc-800 transition-colors"
                    >
                        <Icons.sun className="h-4 w-4" />
                        Billing
                    </Link>
                </nav>
            </aside>
            <main className="flex-1 p-8 bg-gray-50 dark:bg-zinc-950">
                {children}
            </main>
        </div>
    )
}
