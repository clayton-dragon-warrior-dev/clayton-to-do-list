<?php

use App\Http\Controllers\TodoController;
use Illuminate\Support\Facades\Route;

Route::middleware(['web', 'auth'])->group(function () {
    Route::get('/todos', [TodoController::class, 'query'])->name('todos.index');
    Route::get('/todos/{todo}', [TodoController::class, 'getById'])->name('todos.show');
    Route::post('/todos', [TodoController::class, 'store'])->name('todos.store');
    Route::put('/todos/{todo}', [TodoController::class, 'update'])->name('todos.update');
    Route::put('/todos/{todo}/completed', [TodoController::class, 'markAsCompleted'])->name('todos.markAsCompleted');
    Route::delete('/todos/{todo}', [TodoController::class, 'destroy'])->name('todos.destroy');
});
