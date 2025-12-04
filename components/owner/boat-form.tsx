"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Icons } from "@/components/ui/icons"

const boatSchema = z.object({
    name: z.string().min(2, "Name is required"),
    type: z.enum(["YACHT", "SPEEDBOAT", "CATAMARAN", "SAILBOAT", "OTHER"]),
    length: z.coerce.number().min(1, "Length is required"),
    capacity: z.coerce.number().min(1, "Capacity is required"),
    marina: z.string().min(2, "Marina is required"),
    city: z.string().min(2, "City is required"),
    description: z.string().min(10, "Description is required"),
    photos: z.array(z.object({ url: z.string().url() })).min(1, "At least one photo is required"),
    pricing: z.array(z.object({
        duration: z.string(),
        price: z.coerce.number().min(0),
        isActive: z.boolean().default(false)
    }))
})

type BoatFormValues = z.infer<typeof boatSchema>

export function BoatForm() {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState<boolean>(false)

    const form = useForm<BoatFormValues>({
        resolver: zodResolver(boatSchema) as any,
        defaultValues: {
            name: "",
            type: "YACHT",
            length: 0,
            capacity: 0,
            marina: "",
            city: "",
            description: "",
            photos: [{ url: "" }],
            pricing: [
                { duration: "2 hours", price: 0, isActive: false },
                { duration: "4 hours", price: 0, isActive: false },
                { duration: "8 hours", price: 0, isActive: false },
                { duration: "Full Day", price: 0, isActive: false },
            ]
        },
    })

    const { fields: photoFields, append: appendPhoto, remove: removePhoto } = useFieldArray({
        control: form.control,
        name: "photos"
    })

    const { fields: pricingFields } = useFieldArray({
        control: form.control,
        name: "pricing"
    })

    async function onSubmit(values: BoatFormValues) {
        setIsLoading(true)

        try {
            const response = await fetch("/api/boats", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            })

            if (!response.ok) throw new Error("Failed to create boat")

            router.push("/owner/boats")
            router.refresh()
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Boat Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="Sea Breeze" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="YACHT">Yacht</SelectItem>
                                        <SelectItem value="SPEEDBOAT">Speedboat</SelectItem>
                                        <SelectItem value="CATAMARAN">Catamaran</SelectItem>
                                        <SelectItem value="SAILBOAT">Sailboat</SelectItem>
                                        <SelectItem value="OTHER">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="length"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Length (ft)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Capacity (people)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="marina"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Marina</FormLabel>
                                <FormControl>
                                    <Input placeholder="Miami Beach Marina" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl>
                                    <Input placeholder="Miami" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Describe your boat..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Photos</h3>
                    {photoFields.map((field, index) => (
                        <div key={field.id} className="flex gap-2">
                            <FormField
                                control={form.control}
                                name={`photos.${index}.url`}
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <FormControl>
                                            <Input placeholder="Image URL" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="button" variant="outline" onClick={() => removePhoto(index)}>
                                Remove
                            </Button>
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={() => appendPhoto({ url: "" })}>
                        Add Photo
                    </Button>
                </div>

                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Pricing</h3>
                    {pricingFields.map((field, index) => (
                        <div key={field.id} className="grid grid-cols-3 gap-4 items-end">
                            <div className="font-medium">{field.duration}</div>
                            <FormField
                                control={form.control}
                                name={`pricing.${index}.price`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Price ($)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`pricing.${index}.isActive`}
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                        <FormControl>
                                            <input
                                                type="checkbox"
                                                checked={field.value}
                                                onChange={field.onChange}
                                                className="h-4 w-4"
                                            />
                                        </FormControl>
                                        <div className="space-y-1 leading-none">
                                            <FormLabel>Active</FormLabel>
                                        </div>
                                    </FormItem>
                                )}
                            />
                        </div>
                    ))}
                </div>

                <Button disabled={isLoading} type="submit">
                    {isLoading && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
                    Create Boat
                </Button>
            </form>
        </Form>
    )
}
