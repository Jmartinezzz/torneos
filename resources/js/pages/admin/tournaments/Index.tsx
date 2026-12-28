import { Head, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';

import { GenericDataTable } from '@/components/generic-data-table';

import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from '@/components/ui/separator';
import { usePermissions } from '@/hooks/use-permissions';
import { CreateEdit } from '@/pages/admin/tournaments/create-edit';
import tournament from '@/routes/admin/torneos';

import type { Tournament } from '@/types/tournament';

import { columns } from './columns';

type PageProps = {
	tournaments: {
		data: Tournament[];
		current_page: number;
		last_page: number;
		per_page: number;
		total: number;
	}
}

export default function Index({ tournaments }: PageProps) {
	const [open, setOpen] = useState(false);
	const [editingItem, setEditingItem] = useState<Tournament | null>(null);
	const { can } = usePermissions();

	const openCreate = () => {
		setEditingItem(null);
		setOpen(true);
	};

	const openEdit = (item: Tournament) => {
		setEditingItem(item);
		setOpen(true);
	};

	const handleSuccess = () => {
		setOpen(false);
		router.reload({ only: ['tournaments'] });
	};

	return (
		<>
			<Head title="Torneos" />
			<div className="mx-2 mb-4 mt-3 min-h-9/10 rounded-lg p-3 shadow-xl/20 sm:mx-4">

				<h3 className="font-semibold text-2xl">
					Administración de Torneos
				</h3>

				{can('create tournaments') && (
					<div className="mt-3">
						<Dialog open={open} onOpenChange={openCreate}>
							<DialogTrigger asChild>
								<Button>
									<Plus />
									Nuevo Torneo
								</Button>
							</DialogTrigger>

							<DialogContent onInteractOutside={(event) => event.preventDefault()}>
								<DialogHeader>
									<DialogTitle>{editingItem ? 'Editar Torneo' : 'Nuevo Torneo'}</DialogTitle>
									<DialogDescription>
										Completa los datos para crear un nuevo torneo.
									</DialogDescription>
								</DialogHeader>
								<CreateEdit
									item={editingItem}
									onSuccess={handleSuccess}
									onCancel={() => setOpen(false)}
								/>
							</DialogContent>
						</Dialog>
					</div>
				)}

				<Separator className="my-4" />

				<GenericDataTable
					columns={columns}
					data={tournaments.data}
					indexRoute={() => tournament.index().url}
					pagination={{
						current_page: tournaments.current_page,
						last_page: tournaments.last_page,
						per_page: tournaments.per_page,
						total: tournaments.total,
					}}
					editAction
					onEdit={openEdit}
					deleteAction
					deleteRoute={(row) => tournament.destroy(row.id)}
					onDeleteSuccess={() => router.reload({ only: ['tournaments'] })}
				/>
			</div>
		</>
	);
}

Index.layout = {
	breadcrumbs: [
		{
			title: 'Torneos',
		},
	],
};