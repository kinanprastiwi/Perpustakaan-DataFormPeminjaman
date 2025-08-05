<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BukuController;
use App\Http\Controllers\PeminjamanController;

// Routes untuk Data Buku
Route::get('/buku', [BukuController::class, 'index']);          // ambil semua data
Route::get('/buku/{id}', [BukuController::class, 'show']);       // ambil detail
Route::post('/buku', [BukuController::class, 'store']);          // simpan data baru
Route::put('/buku/{id}', [BukuController::class, 'update']);     // update data
Route::delete('/buku/{id}', [BukuController::class, 'destroy']); // hapus data

// Routes untuk Data Peminjaman
Route::get('/peminjaman', [PeminjamanController::class, 'index']);
Route::post('/peminjaman', [PeminjamanController::class, 'store']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
