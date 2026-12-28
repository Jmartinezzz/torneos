import type { RowData } from "@tanstack/react-table"

declare module "@tanstack/react-table" {
    interface ColumnMeta<TData extends RowData, TValue> {
        filter?: {
            type: "text" | "enum" | "date" | "boolean"
            options?: {
                label: string
                value: string
            }[]
        },
        classname?: string
    }
}