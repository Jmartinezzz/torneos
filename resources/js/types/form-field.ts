export type FieldOption = {
    label: string
    value: string
}

type BaseField = {
    name: string
    label: string
    placeholder?: string
    required?: boolean
    disabled?: boolean
    defaultValue?: string
}

export type FormField =
    | (BaseField & { type: "text" })
    | (BaseField & { type: "dropdown"; options: FieldOption[] })
    | (BaseField & { type: "date" })
    // Amplía aquí cuando lo necesites, ej:
    // | (BaseField & { type: "textarea"; rows?: number })
    // | (BaseField & { type: "switch" })
    // | (BaseField & { type: "currency" })

export type FormFieldValues = Record<string, string>