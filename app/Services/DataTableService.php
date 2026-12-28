<?php

namespace App\Services;

use BackedEnum;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class DataTableService
{
    public function paginate(
        Builder $query,
        Request $request,
        array $filters = [],
        array $sortable = [],
        int $defaultPerPage = 10
    ): LengthAwarePaginator {

        $this->applyFilters(
            $query,
            $request->input('filters', []),
            $filters
        );

        $this->applySorting(
            $query,
            $request,
            $sortable
        );

        $perPage = $this->resolvePerPage(
            $request,
            $defaultPerPage
        );

        return $query->paginate(
            $perPage
        )->withQueryString();
    }

    private function applyFilters(
        Builder $query,
        array $requestFilters,
        array $allowedFilters
    ): void {
        foreach ($requestFilters as $field => $filter) {
            if (!isset($allowedFilters[$field])) {
                continue;
            }

            $value = $filter['value'] ?? null;

            if ($value === null || $value === '') {
                continue;
            }

            $type = $allowedFilters[$field] instanceof BackedEnum
                ? $allowedFilters[$field]->value
                : $allowedFilters[$field];

            match ($type) {
                'text' => $query->where(
                    $field,
                    'like',
                    "%{$value}%"
                ),

                'enum' => $query->where(
                    $field,
                    $value
                ),

                'date' => $query->whereDate(
                    $field,
                    $value
                ),

                'boolean' => $query->where(
                    $field,
                    (bool) $value
                ),

                default => null,
            };
        }
    }

    private function applySorting(Builder $query, Request $request, array $sortable): void
    {
        $sort = $request->input('sort');
        $direction = $request->input('direction', 'asc');

        if (!in_array($sort, $sortable, true)) {
            $sort = 'created_at';
        }

        if (!in_array($direction, ['asc', 'desc'], true)) {
            $direction = 'asc';
        }

        $query->orderBy($sort, $direction);
    }

    private function resolvePerPage(
        Request $request,
        int $default
    ): int {
        $perPage = (int) $request->input(
            'perPage',
            $default
        );

        return min(max($perPage, 1), 100);
    }
}
