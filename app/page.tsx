import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center" href="#">
          <span className="font-bold text-xl text-primary">Boat CRM</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/auth/login">
            Login
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/auth/register">
            Register
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-zinc-900 text-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  The Premium Platform for Boat Owners & Brokers
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl">
                  Manage your fleet, find the perfect vessel with AI, and connect seamlessly.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/auth/register">
                  <Button className="bg-primary text-white hover:bg-primary/90">Get Started</Button>
                </Link>
                <Link href="/auth/login">
                  <Button variant="outline" className="text-black bg-white hover:bg-gray-200 border-transparent">Login</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-zinc-800">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">For Owners</h3>
                <p className="text-muted-foreground">
                  Manage availability, pricing, and bookings with a professional dashboard.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">For Brokers</h3>
                <p className="text-muted-foreground">
                  Use our AI-powered search to find the exact boat your client needs in seconds.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Secure Payments</h3>
                <p className="text-muted-foreground">
                  Integrated with Stripe for secure subscription management and payments.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">© 2024 Boat CRM. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  )
}
