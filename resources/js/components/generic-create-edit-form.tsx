import { useEffect } from "react"
import { useForm } from "@inertiajs/react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { DynamicInput } from "@/components/dynamic-input"

import type { FormField, FormFieldValues } from "@/types/form-field"

type Method = "get" | "post" | "put" | "patch" | "delete"
type RouteDef = { url: string; method?: Method }
type RouteInput = RouteDef | string | (() => RouteDef | string)

type GenericCreateEditFormProps<TItem extends { id?: number | string }> = {
    title: string
    item?: TItem | null
    fields: FormField[]

    storeRoute: RouteInput
    updateRoute?: RouteInput

    onSuccess?: () => void
    onCancel?: () => void

    submitLabel?: string
    cancelLabel?: string
}

function resolveRoute(route: RouteInput): { url: string; method: Method } {
    const resolved = typeof route === "function" ? route() : route

    if (typeof resolved === "string") {
        return { url: resolved, method: "post" }
    }

    return { url: resolved.url, method: resolved.method ?? "post" }
}

function buildInitialValues(fields: FormField[], item?: Record<string, unknown> | null) {
    return fields.reduce<FormFieldValues>((acc, field) => {
        const itemValue = item?.[field.name]

        acc[field.name] =
            itemValue !== undefined && itemValue !== null
                ? String(itemValue)
                : (field.defaultValue ?? "")

        return acc
    }, {})
}

export function GenericCreateEditForm<TItem extends { id?: number | string }>({
    title,
    item,
    fields,
    storeRoute,
    updateRoute,
    onSuccess,
    onCancel,
    submitLabel,
    cancelLabel = "Cancelar",
}: GenericCreateEditFormProps<TItem>) {

    const isEdit = !!item?.id

    const { data, setData, post, put, processing, errors, clearErrors, reset } =
        useForm<FormFieldValues>(buildInitialValues(fields, item))

    useEffect(() => {
        reset()
        setData(buildInitialValues(fields, item))
        clearErrors()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [item])

    const handleFieldChange = (name: string, value: string) => {
        setData(name, value)
        clearErrors(name)
    }

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        const route = isEdit
            ? resolveRoute(updateRoute ?? storeRoute)
            : resolveRoute(storeRoute)

        const submit = { post, put }[route.method === "put" ? "put" : "post"]

        submit(route.url, {
            onSuccess: () => {
                toast.success(
                    `${title} ${isEdit ? "actualizado" : "creado"} correctamente`, {
                    duration: 3000,
                    position: "top-right",
                }
                )
                onSuccess?.()
            },
            onError: (formErrors) => {
                console.error("Error:", formErrors)
            },
        })
    }

    return (
        <form onSubmit={handleSubmit}>

            <div className="py-2">
                {fields.map((field) => (
                    <DynamicInput
                        key={field.name}
                        field={field}
                        value={data[field.name] ?? ""}
                        error={errors[field.name]}
                        onChange={(value) => handleFieldChange(field.name, value)}
                    />
                ))}
            </div>

            <div className="flex justify-end gap-2 pt-2">
                <Button
                    type="button"
                    variant="outline"
                    disabled={processing}
                    onClick={onCancel}
                >
                    {cancelLabel}
                </Button>

                <Button type="submit" disabled={processing}>
                    {submitLabel ?? (isEdit ? "Guardar cambios" : "Crear")}
                </Button>
            </div>

        </form>
    )
}