<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

final class WargaPageController extends BaseWargaController
{
    public function dashboard(): Response
    {
        return Inertia::render('warga/Dashboard', $this->baseProps(
            'Dasbor Warga',
            'Ringkasan surat, tagihan iuran, kas lingkungan, dan agenda RT/RW dalam satu dasbor.',
        ));
    }

    public function keluarga(): Response
    {
        return Inertia::render('warga/Keluarga', $this->baseProps(
            'Data Keluarga',
            'Kartu keluarga, anggota keluarga, dan pengajuan pembaruan data kependudukan.',
        ));
    }

    public function surat(): Response
    {
        return Inertia::render('warga/Surat', $this->baseProps(
            'Surat Pengantar',
            'Ajukan dan pantau surat pengantar digital berjenjang RT → RW hingga siap dicetak dan ditandatangani manual.',
        ));
    }

    public function iuran(): Response
    {
        return Inertia::render('warga/Iuran', $this->baseProps(
            'Iuran & Tagihan',
            'Tagihan bulanan, pembayaran QRIS/virtual account, dan kuitansi digital.',
        ));
    }

    public function keuangan(): Response
    {
        return Inertia::render('warga/Keuangan', $this->baseProps(
            'Transparansi Kas',
            'Buku kas RT dan RW yang terbuka, lengkap dengan mutasi dan persentase iuran warga.',
        ));
    }

    public function kegiatan(): Response
    {
        return Inertia::render('warga/Kegiatan', $this->baseProps(
            'Kegiatan & Ronda',
            'Kalender kegiatan RT/RW, jadwal ronda, serta konfirmasi kehadiran.',
        ));
    }

    public function pengumuman(): Response
    {
        return Inertia::render('warga/Pengumuman', $this->baseProps(
            'Pengumuman',
            'Pengumuman resmi RW dan RT dengan tingkat urgensi Info Umum, Penting, dan Darurat.',
        ));
    }

    public function aduan(): Response
    {
        return Inertia::render('warga/Aduan', $this->baseProps(
            'Aduan Warga',
            'Laporkan masalah fasilitas lingkungan dan pantau tindak lanjutnya.',
        ));
    }

    public function bansos(): Response
    {
        return Inertia::render('warga/Bansos', $this->baseProps(
            'Bantuan Sosial',
            'Status usulan, program bansos, dan riwayat distribusi bantuan keluarga.',
        ));
    }

    public function profil(): Response
    {
        return Inertia::render('warga/Profil', $this->baseProps(
            'Profil & Keamanan',
            'Kelola data akun, verifikasi kependudukan, dan preferensi notifikasi.',
        ));
    }
}
