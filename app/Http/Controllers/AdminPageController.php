<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

final class AdminPageController extends BaseAdminController
{
    public function dashboard(): Response
    {
        return Inertia::render('admin/Dashboard', $this->baseProps(
            'Dasbor Pengurus',
            'Ringkasan antrean verifikasi, iuran, kas RT, demografi, dan agenda lingkungan RT-03.',
        ));
    }

    public function kependudukan(): Response
    {
        return Inertia::render('admin/Kependudukan', $this->baseProps(
            'Data Kependudukan',
            'Verifikasi kartu keluarga, pengajuan pembaruan warga, dan demografi RT-03.',
        ));
    }

    public function surat(): Response
    {
        return Inertia::render('admin/Surat', $this->baseProps(
            'Verifikasi Surat',
            'Antrean surat pengantar warga RT-03 yang menunggu verifikasi dan pengesahan RW.',
        ));
    }

    public function iuran(): Response
    {
        return Inertia::render('admin/Iuran', $this->baseProps(
            'Iuran & Tagihan',
            'Tagihan bulanan KK, verifikasi bukti transfer, dan konfigurasi jenis iuran RT-03.',
        ));
    }

    public function kas(): Response
    {
        return Inertia::render('admin/Kas', $this->baseProps(
            'Buku Kas RT',
            'Catat pemasukan dan pengeluaran kas RT-03 lengkap dengan kategori dan bukti nota.',
        ));
    }

    public function bansos(): Response
    {
        return Inertia::render('admin/Bansos', $this->baseProps(
            'Bantuan Sosial',
            'Pendataan kandidat penerima, kuota program RW, dan log distribusi bansos RT-03.',
        ));
    }

    public function kegiatan(): Response
    {
        return Inertia::render('admin/Kegiatan', $this->baseProps(
            'Kegiatan & Ronda',
            'Kelola agenda RT/RW, konfirmasi kehadiran warga, dan pembagian regu ronda.',
        ));
    }

    public function pengumuman(): Response
    {
        return Inertia::render('admin/Pengumuman', $this->baseProps(
            'Pengumuman',
            'Siaran pengumuman terarah untuk warga RT-03 dengan integrasi ringkasan WhatsApp.',
        ));
    }

    public function aduan(): Response
    {
        return Inertia::render('admin/Aduan', $this->baseProps(
            'Aduan Warga',
            'Kotak aspirasi dan laporan lingkungan warga RT-03 beserta tindak lanjutnya.',
        ));
    }

    public function pengaturan(): Response
    {
        return Inertia::render('admin/Pengaturan', $this->baseProps(
            'Pengaturan RT',
            'Profil wilayah RT-03, susunan pengurus, jenis iuran, dan notifikasi WhatsApp.',
        ));
    }
}
