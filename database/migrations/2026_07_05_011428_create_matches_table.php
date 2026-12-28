<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('matches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('team_id')
                ->constrained('tournaments')
                ->cascadeOnDelete();
            $table->foreignId('local_team_id')
                ->constrained('teams')
                ->cascadeOnDelete();
            $table->foreignId('away_team_id')
                ->constrained('teams')
                ->cascadeOnDelete();
            $table->unsignedTinyInteger('jornada');
            $table->unsignedTinyInteger('goles_local')->default(0);
            $table->unsignedTinyInteger('goles_visitante')->default(0);
            $table->timestamp('fecha')->nullable();
            $table->enum('fase', ['liga', 'cuartos', 'semifinal', 'final'])
                ->default('liga');
            $table->enum('estado', ['pendiente', 'en_progreso', 'finalizado', 'suspendido'])
                ->default('pendiente');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('matches');
    }
};
