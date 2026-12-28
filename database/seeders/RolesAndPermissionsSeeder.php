<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // definición de roles y permisos
        $defaultActions = ['view', 'create', 'edit', 'delete'];

        $permissions = [
            'tournaments' => [
                ...$defaultActions,
                'generate draw',
            ],
            'teams' => $defaultActions,
            'players' => $defaultActions,
            'referees' => ['view', 'create',],
        ];

        // creación de permisos
        foreach ($permissions as $module => $actions) {
            foreach ($actions as $action) {
                Permission::firstOrCreate([
                    'name' => "{$action} {$module}",
                    'guard_name' => 'web'
                ]);
            }
        }

        // crear roles
        $root = Role::firstOrCreate(['name' => 'root', 'guard_name' => 'web',]);
        $admin = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web',]);
        $contributor = Role::firstOrCreate(['name' => 'contributor', 'guard_name' => 'web',]);
        $agent = Role::firstOrCreate(['name' => 'agent', 'guard_name' => 'web',]);

        // asignación de permisos a roles
        $root->syncPermissions(Permission::all());
        $admin->syncPermissions(Permission::all());
        $contributor->syncPermissions(Permission::all());
        $agent->syncPermissions([
            'create tournaments',
            'edit tournaments',
        ]);
    }
}
