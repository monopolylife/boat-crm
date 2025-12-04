import { BoatForm } from "@/components/owner/boat-form"

export default function NewBoatPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Add New Boat</h1>
                <p className="text-muted-foreground">
                    Fill in the details below to list your boat.
                </p>
            </div>
            <BoatForm />
        </div>
    )
}
