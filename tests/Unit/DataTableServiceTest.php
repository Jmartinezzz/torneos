<?php

use App\Enums\DataTableFilterType;
use App\Models\Admin\Tournament;
use App\Services\DataTableService;
use Illuminate\Http\Request;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(Tests\TestCase::class, RefreshDatabase::class);

test('applies backed enum filters', function () {
    Tournament::query()->forceCreate([
        'nombre' => 'Copa Apertura',
    ]);

    Tournament::query()->forceCreate([
        'nombre' => 'Copa Clausura',
    ]);

    $results = app(DataTableService::class)->paginate(
        query: Tournament::query(),
        request: Request::create('/', 'GET', [
            'filters' => [
                'nombre' => ['value' => 'Apertura'],
            ],
        ]),
        filters: [
            'nombre' => DataTableFilterType::TEXT,
        ],
    );

    expect($results->total())->toBe(1)
        ->and($results->items()[0]->nombre)->toBe('Copa Apertura');
});
