<?php

use App\Http\Controllers\LandingPageController;
use App\Http\Controllers\WargaPageController;
use Illuminate\Support\Facades\Route;

Route::get('/', LandingPageController::class)->name('landing');

Route::prefix('warga')->name('warga.')->group(function () {
    Route::get('/', [WargaPageController::class, 'dashboard'])->name('dashboard');
    Route::get('/keluarga', [WargaPageController::class, 'keluarga'])->name('keluarga');
    Route::get('/surat', [WargaPageController::class, 'surat'])->name('surat');
    Route::get('/iuran', [WargaPageController::class, 'iuran'])->name('iuran');
    Route::get('/keuangan', [WargaPageController::class, 'keuangan'])->name('keuangan');
    Route::get('/kegiatan', [WargaPageController::class, 'kegiatan'])->name('kegiatan');
    Route::get('/pengumuman', [WargaPageController::class, 'pengumuman'])->name('pengumuman');
    Route::get('/aduan', [WargaPageController::class, 'aduan'])->name('aduan');
    Route::get('/bansos', [WargaPageController::class, 'bansos'])->name('bansos');
    Route::get('/profil', [WargaPageController::class, 'profil'])->name('profil');
});

Route::fallback(fn () => redirect()->route('landing'));

