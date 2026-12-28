import type { ColumnDef } from "@tanstack/react-table"
import upperFirst from "lodash/upperFirst"
import { Badge } from "@/components/ui/badge"
import type { Tournament } from "@/types/tournament"

export const columns: ColumnDef<Tournament>[] = [
    {
        accessorKey: "id",
        header: "ID",
        enableSorting: false,
        meta: {
            filter: {
                type: "text",
            },
            classname: "w-24",
        },
    },
    {
        accessorKey: "nombre",
        header: "Nombre",
        meta: {
            filter: {
                type: "text",
            },
        },
    },
    {
        accessorKey: "fecha_inicio",
        header: "Fecha de inicio"
    },
    {
        accessorKey: "fase_actual",
        header: "Fase Actual",
        meta: {
            filter: {
                type: "enum",
                options: [
                    {
                        label: "Liga",
                        value: "liga",
                    },
                    {
                        label: "Cuartos de Final",
                        value: "cuartos",
                    },
                    {
                        label: "Semifinal",
                        value: "semifinal",
                    },
                    {
                        label: "Final",
                        value: "final",
                    },
                ],
            },
        },
    },
    {
        accessorKey: "estado",
        header: "Estado",
        meta: {
            filter: {
                type: "enum",
                options: [
                    {
                        label: "En preparación",
                        value: "en preparación",
                    },
                    {
                        label: "En progreso",
                        value: "en progreso",
                    },
                    {
                        label: "Finalizado",
                        value: "finalizado",
                    },
                ],
            },
        },
        cell: ({ row }) => {
            const state = row.getValue("estado") as string
            const colorState = {
                "en preparación": "bg-blue-100 text-sky-700",
                "en progreso": "bg-emerald-100 text-emerald-700",
                "finalizado": "bg-orange-100 text-orange-700",
            }

            return (
                <Badge className={colorState[state as keyof typeof colorState]}>
                    {upperFirst(state)}
                </Badge>
            )
        },
    },
]