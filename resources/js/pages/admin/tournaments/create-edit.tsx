import { GenericCreateEditForm } from "@/components/generic-create-edit-form"
import tournament from "@/routes/admin/torneos"

import type { Tournament } from "@/types/tournament"

type CreateEditProps = {
    item?: Tournament | null
    onSuccess: () => void
    onCancel: () => void
}

export function CreateEdit({ item, onSuccess, onCancel }: CreateEditProps) {
    return (
        <GenericCreateEditForm
            title="Torneo"
            item={item}
            onSuccess={onSuccess}
            onCancel={onCancel}
            fields={[
                { name: "nombre", label: "Nombre", placeholder: "Nombre del torneo", type: "text", required: true },
                { name: "fecha_inicio", label: "Fecha de inicio", type: "date", required: true },
            ]}
            storeRoute={tournament.store}
            updateRoute={item ? () => tournament.update(item.id) : undefined}
        />
    )
}