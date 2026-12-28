import { router } from "@inertiajs/react"
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table"

import type {
    ColumnDef,
    OnChangeFn,
    SortingState,
} from "@tanstack/react-table"

import {
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    ChevronLeft,
    ChevronRight,
    Pencil,
    Trash2,
} from "lucide-react"

import { useCallback, useState, useMemo } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"

import { cn } from "@/lib/utils"

type FilterValue = string | number | boolean | null

export type DataTableFilter = {
    value: FilterValue
}

export type DataTableFilters = Record<string, DataTableFilter>

type Pagination = {
    current_page: number
    last_page: number
    per_page: number
    total: number
}

type RouteValue = string | { url: string; method?: string }

type DataTableProps<TData, TValue> = {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]

    route: () => RouteValue

    indexRoute: () => string

    pagination: Pagination
    perPageOptions?: number[]

    initialSorting?: SortingState
    initialFilters?: DataTableFilters

    editAction?: boolean
    onEdit?: (row: TData) => void

    deleteAction?: boolean
    deleteRoute?: (row: TData) => RouteValue
    onDeleteSuccess?: () => void

    deleteConfirmTitle?: string
    deleteConfirmDescription?: string
}

export function GenericDataTable<TData, TValue>({
    columns,
    data,
    indexRoute,
    pagination,
    perPageOptions = [5, 10, 25, 50, 100],
    initialSorting = [],
    initialFilters = {},
    editAction = false,
    onEdit,
    deleteAction = false,
    deleteRoute,
    onDeleteSuccess,
    deleteConfirmTitle = "¿Eliminar este registro?",
    deleteConfirmDescription = "Esta acción no se puede deshacer. El registro se eliminará permanentemente.",
}: DataTableProps<TData, TValue>) {

    const [sorting, setSorting] = useState<SortingState>(initialSorting)
    const [filters, setFilters] = useState<DataTableFilters>(initialFilters)

    const updateQuery = useCallback((overrides: {
        page?: number
        perPage?: number
        sorting?: SortingState
        filters?: DataTableFilters
    }) => {
        const nextSorting = overrides.sorting ?? sorting
        const nextFilters = overrides.filters ?? filters

        router.get(
            indexRoute(),
            {
                page: overrides.page ?? 1,
                perPage: overrides.perPage ?? pagination.per_page,
                sort: nextSorting[0]?.id,
                direction: nextSorting[0]?.desc ? "desc" : "asc",
                filters: nextFilters,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        )
    }, [indexRoute, sorting, filters, pagination.per_page])

    const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
        const newSorting =
            typeof updater === "function"
                ? updater(sorting)
                : updater

        setSorting(newSorting)
        updateQuery({ sorting: newSorting })
    }

    const handleFilterChange = (
        field: string,
        value: FilterValue
    ) => {
        const newFilters = {
            ...filters,
            [field]: {
                value,
            },
        }

        setFilters(newFilters)
        updateQuery({ filters: newFilters })
    }

    const handlePageChange = (page: number) => {
        updateQuery({ page })
    }

    const handlePerPageChange = (perPage: number) => {
        updateQuery({ page: 1, perPage })
    }

    const handleDelete = (row: TData) => {
        if (!deleteRoute) return

        router.delete(deleteRoute(row), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success("Registro eliminado correctamente", {
                    position: "top-right",
                })
                onDeleteSuccess?.()
            },
            onError: () => {
                toast.error("No se pudo eliminar el registro")
            },
        })
    }

    // se agregan acciones
    const tableColumns = useMemo<ColumnDef<TData, TValue>[]>(() => {
        if (!editAction && !deleteAction) {
            return columns
        }

        const actionsColumn: ColumnDef<TData, TValue> = {
            id: "actions",
            header: "Acciones",
            enableSorting: false,
            cell: ({ row }) => (
                <div className="flex items-center justify-center gap-1">

                    {editAction && (
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    type="button"
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => onEdit?.(row.original)}
                                >
                                    <Pencil className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                Editar
                            </TooltipContent>
                        </Tooltip>
                    )}

                    {deleteAction && (
                        <AlertDialog>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <AlertDialogTrigger asChild>
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="ghost"
                                        >
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </AlertDialogTrigger>
                                </TooltipTrigger>
                                <TooltipContent>
                                    Eliminar
                                </TooltipContent>
                            </Tooltip>

                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>
                                        {deleteConfirmTitle}
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                        {deleteConfirmDescription}
                                    </AlertDialogDescription>
                                </AlertDialogHeader>

                                <AlertDialogFooter>
                                    <AlertDialogCancel>
                                        Cancelar
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={() => handleDelete(row.original)}
                                    >
                                        Eliminar
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )}

                </div>
            ),
        }

        return [...columns, actionsColumn]
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [columns, editAction, deleteAction, onEdit, deleteRoute])

    const table = useReactTable({
        data,
        columns: tableColumns,

        state: {
            sorting,
        },

        onSortingChange: handleSortingChange,

        manualSorting: true,
        manualFiltering: true,
        manualPagination: true,

        pageCount: pagination.last_page,

        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className="min-w-0 overflow-hidden rounded-md border shadow">

            <Table className="min-w-160">

                {/* HEADER */}
                <TableHeader className="bg-black">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow
                            key={headerGroup.id}
                            className="bg-black hover:bg-black"
                        >
                            {headerGroup.headers.map((header) => (
                                <TableHead
                                    key={header.id}
                                    className={cn(
                                        "text-white",
                                        header.column.id == "actions" && "text-center"
                                    )}
                                >
                                    {header.isPlaceholder
                                        ? null
                                        : header.column.getCanSort()
                                            ? (
                                                <button
                                                    type="button"
                                                    onClick={header.column.getToggleSortingHandler()}
                                                    className="flex items-center gap-2 text-white"
                                                >
                                                    {flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )}

                                                    {header.column.getIsSorted() === "asc" && (
                                                        <ArrowUp className="h-4 w-4" />
                                                    )}

                                                    {header.column.getIsSorted() === "desc" && (
                                                        <ArrowDown className="h-4 w-4" />
                                                    )}

                                                    {!header.column.getIsSorted() && (
                                                        <ArrowUpDown className="h-4 w-4" />
                                                    )}
                                                </button>
                                            )
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>

                {/* FILTERS */}
                <TableBody>
                    <TableRow>
                        {table.getHeaderGroups()[0].headers.map((header) => {
                            const filter = header.column.columnDef.meta?.filter

                            if (!filter) {
                                return (
                                    <TableCell key={header.id} />
                                )
                            }

                            const field = header.column.id
                            const value = filters[field]?.value ?? ""

                            if (filter.type === "text") {
                                return (
                                    <TableCell key={header.id}>
                                        <Input
                                            value={String(value)}
                                            placeholder={`Filtrar ${String(
                                                header.column.columnDef.header
                                            )}`}
                                            onChange={(event) =>
                                                handleFilterChange(
                                                    field,
                                                    event.target.value
                                                )
                                            }
                                        />
                                    </TableCell>
                                )
                            }

                            if (filter.type === "enum") {
                                return (
                                    <TableCell key={header.id}>
                                        <Select
                                            value={String(value)}
                                            onValueChange={(newValue) =>
                                                handleFilterChange(
                                                    field,
                                                    newValue === "all"
                                                        ? null
                                                        : newValue
                                                )
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Todos" />
                                            </SelectTrigger>

                                            <SelectContent>
                                                <SelectItem value="all">
                                                    Todos
                                                </SelectItem>

                                                {filter.options?.map((option) => (
                                                    <SelectItem
                                                        key={option.value}
                                                        value={option.value}
                                                    >
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                )
                            }

                            return (
                                <TableCell key={header.id} />
                            )
                        })}
                    </TableRow>
                </TableBody>

                {/* DATA */}
                <TableBody>
                    {table.getRowModel().rows.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow
                                key={row.id}
                                className="odd:bg-muted/30 hover:bg-muted/80"
                            >
                                {row.getVisibleCells().map((cell) => {
                                    return (
                                        <TableCell key={cell.id} className={cell.column.columnDef.meta?.classname}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    )
                                })}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell
                                colSpan={tableColumns.length}
                                className="h-24 text-center"
                            >
                                No hay resultados.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>

            </Table>

            {/* PAGINATION */}
            <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="text-sm text-muted-foreground">
                    Mostrando{" "}
                    {pagination.total === 0
                        ? 0
                        : (pagination.current_page - 1) *
                        pagination.per_page +
                        1}
                    {" - "}
                    {Math.min(
                        pagination.current_page *
                        pagination.per_page,
                        pagination.total
                    )}
                    {" de "}
                    {pagination.total}
                </div>

                <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end">

                    <Select
                        value={String(pagination.per_page)}
                        onValueChange={(value) =>
                            handlePerPageChange(Number(value))
                        }
                    >
                        <SelectTrigger className="w-25">
                            <SelectValue />
                        </SelectTrigger>

                        <SelectContent>
                            {perPageOptions.map((option) => (
                                <SelectItem
                                    key={option}
                                    value={String(option)}
                                >
                                    {option} / página
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <button
                        type="button"
                        disabled={pagination.current_page <= 1}
                        onClick={() =>
                            handlePageChange(
                                pagination.current_page - 1
                            )
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border disabled:pointer-events-none disabled:opacity-50"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>

                    <span className="text-sm">
                        Página {pagination.current_page} de{" "}
                        {pagination.last_page}
                    </span>

                    <button
                        type="button"
                        disabled={
                            pagination.current_page >=
                            pagination.last_page
                        }
                        onClick={() =>
                            handlePageChange(
                                pagination.current_page + 1
                            )
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border disabled:pointer-events-none disabled:opacity-50"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>

                </div>
            </div>

        </div>
    )
}