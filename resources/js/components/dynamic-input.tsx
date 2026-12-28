import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"


import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

import type { FormField } from "@/types/form-field"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

type DynamicInputProps = {
    field: FormField
    value: string
    onChange: (value: string) => void
    error?: string
}

export function DynamicInput({
    field,
    value,
    onChange,
    error,
}: DynamicInputProps) {

    const renderInput = () => {
        switch (field.type) {

            case "dropdown":
                return (
                    <Select
                        value={value || undefined}
                        disabled={field.disabled}
                        onValueChange={onChange}
                    >
                        <SelectTrigger
                            id={field.name}
                            className={cn("w-full", error && "border-destructive")}
                        >
                            <SelectValue
                                placeholder={field.placeholder || "Seleccione una opción"}
                            />
                        </SelectTrigger>

                        <SelectContent>
                            {field.options.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )

            case "date":
                return (
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                id={field.name}
                                type="button"
                                variant="outline"
                                disabled={field.disabled}
                                className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !value && "text-muted-foreground",
                                    error && "border-destructive"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {value
                                    ? format(new Date(value), "dd/MM/yyyy")
                                    : (field.placeholder || "Seleccione una fecha")}
                            </Button>
                        </PopoverTrigger>

                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={value ? new Date(value) : undefined}
                                onSelect={(date) =>
                                    onChange(date ? format(date, "yyyy-MM-dd") : "")
                                }
                            />
                        </PopoverContent>
                    </Popover>
                )

            case "text":
            default:
                return (
                    <Input
                        id={field.name}
                        name={field.name}
                        type="text"
                        value={value}
                        placeholder={field.placeholder || ""}
                        disabled={field.disabled}
                        className={cn(error && "border-destructive")}
                        onChange={(event) => onChange(event.target.value)}
                    />
                )
        }
    }

    return (
        <div className="mb-4 grid gap-2">
            <Label htmlFor={field.name}>
                {field.label}
                {field.required && <span className="text-destructive"> *</span>}
            </Label>

            {renderInput()}

            {error && (
                <p className="text-sm text-destructive">{error}</p>
            )}
        </div>
    )
}