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
        Schema::create('tournaments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')
                ->constrained()
                ->nullOnDelete();
            $table->string('nombre');
            $table->enum('fase_actual', ['liga', 'cuartos', 'semifinal', 'final'])
                ->default('liga');
            $table->enum('estado', ['en preparación', 'en progreso', 'finalizado'])
                ->default('en preparación');
            $table->date('fecha_inicio');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tournaments');
    }
};
