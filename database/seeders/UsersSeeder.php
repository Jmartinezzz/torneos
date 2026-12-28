<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Root',
                'email' => 'root@yahoo.com',
                'password' => '2332',
                'role' => 'root',
            ],
            [
                'name' => 'Administrador',
                'email' => 'admin@yahoo.com',
                'password' => '2332',
                'role' => 'admin',
            ],
            [
                'name' => 'Administrador 2',
                'email' => 'admin2@example.com',
                'password' => '2332',
                'role' => 'admin',
            ],
            [
                'name' => 'Colaborador',
                'email' => 'contributor@example.com',
                'password' => '2332',
                'role' => 'contributor',
            ],
            [
                'name' => 'Representante',
                'email' => 'representante@example.com',
                'password' => '2332',
                'role' => 'agent',
            ],
        ];

        foreach ($users as $data) {
            $role = $data['role'];
            unset($data['role']);
            $user = User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'name' => $data['name'],
                    'password' => Hash::make($data['password']),
                ]
            );
            $user->syncRoles([$role]);
        }
    }
}
