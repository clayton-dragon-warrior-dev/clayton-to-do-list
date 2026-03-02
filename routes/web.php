<?php

use App\Http\Controllers\Auth\LoginController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('todos');
});

Route::get('/todos', function () {
    return view('todos');
});

Route::get('/login', function () {
    return view('todos');
})->name('login');
Route::post('/login', [LoginController::class, 'login']);
Route::get('/user', [LoginController::class, 'user'])->middleware('auth')->name('user');
Route::post('/logout', [LoginController::class, 'logout'])->middleware('auth')->name('logout');
