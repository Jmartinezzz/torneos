<?php

namespace App\Http\Controllers\Admin;

use App\Enums\DataTableFilterType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\TournamentRequest;
use App\Models\Admin\Tournament;
use App\Services\DataTableService;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Response;

class TournamentController extends Controller implements HasMiddleware
{
    use AuthorizesRequests;

    public static function middleware(): array
    {
        return [
            new Middleware('permission:view tournaments', only: ['index', 'show']),
            new Middleware('permission:create tournaments', only: ['store']),
            new Middleware('permission:edit tournaments', only: ['edit', 'update']),
            new Middleware('permission:delete tournaments', only: ['destroy']),
        ];
    }
    public function index(Request $request, DataTableService $dataTableService): Response
    {
        $tournaments = $dataTableService->paginate(
            query: Tournament::query()->visibleTo($request->user()),
            request: $request,
            filters: [
                'id' => DataTableFilterType::TEXT,
                'nombre' => DataTableFilterType::TEXT,
                'fase_actual' => DataTableFilterType::ENUM,
                'estado' => DataTableFilterType::ENUM,
            ],
            sortable: [
                'nombre',
                'fase_actual',
                'estado',
                'fecha_inicio',
            ]
        );

        return inertia('admin/tournaments/Index', [
            'tournaments' => $tournaments
        ]);
    }

    public function store(TournamentRequest $request): RedirectResponse
    {
        $request->user()->tournaments()->create($request->validated());
        return to_route('admin.torneos.index')
            ->with('success', 'Torneo creado correctamente.');
    }

    public function update(TournamentRequest $request, Tournament $torneo): RedirectResponse
    {
        $this->authorize('update', $torneo);

        $torneo->update($request->validated());
        return to_route('admin.torneos.index')
            ->with('success', 'Torneo actualizado correctamente.');
    }

    public function destroy(Tournament $torneo): RedirectResponse
    {
        $this->authorize('delete', $torneo);

        $torneo->delete();

        return to_route('admin.torneos.index')
            ->with('success', 'Torneo eliminado correctamente.');
    }
}
