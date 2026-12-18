<?php

use App\Http\Controllers\AdminPageController;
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

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminPageController::class, 'dashboard'])->name('dashboard');
    Route::get('/kependudukan', [AdminPageController::class, 'kependudukan'])->name('kependudukan');
    Route::get('/surat', [AdminPageController::class, 'surat'])->name('surat');
    Route::get('/iuran', [AdminPageController::class, 'iuran'])->name('iuran');
    Route::get('/kas', [AdminPageController::class, 'kas'])->name('kas');
    Route::get('/bansos', [AdminPageController::class, 'bansos'])->name('bansos');
    Route::get('/kegiatan', [AdminPageController::class, 'kegiatan'])->name('kegiatan');
    Route::get('/pengumuman', [AdminPageController::class, 'pengumuman'])->name('pengumuman');
    Route::get('/aduan', [AdminPageController::class, 'aduan'])->name('aduan');
    Route::get('/pengaturan', [AdminPageController::class, 'pengaturan'])->name('pengaturan');
});

Route::fallback(fn () => redirect()->route('landing'));

