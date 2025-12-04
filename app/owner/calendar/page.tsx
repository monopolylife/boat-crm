"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CalendarPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date())

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Availability Calendar</h1>
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Select Dates</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md border"
                        />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Status for {date?.toDateString()}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <p className="text-muted-foreground">
                                Mark this date as available or unavailable for bookings.
                            </p>
                            {/* Add functionality to toggle availability here */}
                            <div className="flex gap-2">
                                <button className="bg-green-500 text-white px-4 py-2 rounded">Available</button>
                                <button className="bg-red-500 text-white px-4 py-2 rounded">Unavailable</button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
