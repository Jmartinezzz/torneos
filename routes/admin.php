<?php

use App\Http\Controllers\Admin\TournamentController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('/torneos', TournamentController::class)
        ->except(['create']);
});
