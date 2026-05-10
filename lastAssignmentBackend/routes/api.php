<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BlogsController;
use Illuminate\Support\Facades\Route;

Route::middleware('guest')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);

    Route::post('/logout', [AuthController::class, 'logout']);

    
    Route::post('/create/blog', [BlogsController::class, 'createBlog']);
    
});

Route::get('/fetchAllBlog', [BlogsController::class, 'fetchAllBlog']);
Route::post('/update/blog/{id}', [BlogsController::class, 'updateBlog']);
Route::post('/delete/blog/{id}', [BlogsController::class, 'deleteBlog']);
Route::get('/blog/{id}', [BlogsController::class, 'getBlog']);

 