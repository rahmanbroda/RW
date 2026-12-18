<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

final class AdminRwPageController extends BaseAdminRwController
{
    public function dashboard(): Response
    {
        return Inertia::render('admin-rw/Dashboard', $this->baseProps(
            'Dasbor RW',
            'Konsolidasi 8 RT: pengesahan surat, kas RW, setoran RT, bansos, dan agenda lintas RT.',
        ));
    }

    public function rt(): Response
    {
        return Inertia::render('admin-rw/MasterRt', $this->baseProps(
            'Master Data RT',
            'Kelola 8 RT di bawah RW 05 Sukamaju beserta pengurus, wilayah, dan status layanan.',
        ));
    }

    public function kependudukan(): Response
    {
        return Inertia::render('admin-rw/Kependudukan', $this->baseProps(
            'Demografi Multi-RT',
            'Statistik gabungan maupun per RT: jiwa, gender, kelompok usia, dan rumah kontrak.',
        ));
    }

    public function surat(): Response
    {
        return Inertia::render('admin-rw/Surat', $this->baseProps(
            'Pengesahan Surat',
            'Antrean surat pengantar dari RT yang memerlukan pengesahan dan nomor RW.',
        ));
    }

    public function iuran(): Response
    {
        return Inertia::render('admin-rw/Iuran', $this->baseProps(
            'Iuran Kolektif RW',
            'Iuran terpadu yang ditagihkan ke kas setiap RT beserta status setoran bulanan.',
        ));
    }

    public function kas(): Response
    {
        return Inertia::render('admin-rw/Kas', $this->baseProps(
            'Buku Kas RW',
            'Pembukuan kas tingkat RW terpisah dari kas RT, lengkap dengan kategori dan nota.',
        ));
    }

    public function bansos(): Response
    {
        return Inertia::render('admin-rw/Bansos', $this->baseProps(
            'Konsolidasi Bansos',
            'Rekap usulan kandidat dari seluruh RT untuk disesuaikan dengan kuota program.',
        ));
    }

    public function kegiatan(): Response
    {
        return Inertia::render('admin-rw/Kegiatan', $this->baseProps(
            'Kegiatan Lintas RT',
            'Agenda tingkat RW, kerja bakti massal, posyandu, dan partisipasi tiap RT.',
        ));
    }

    public function pengumuman(): Response
    {
        return Inertia::render('admin-rw/Pengumuman', $this->baseProps(
            'Pengumuman RW',
            'Siaran ke seluruh warga 8 RT atau khusus kepada para Ketua RT.',
        ));
    }

    public function aduan(): Response
    {
        return Inertia::render('admin-rw/Aduan', $this->baseProps(
            'Aduan Lintas RT',
            'Aduan warga yang dilimpahkan RT ke RW sesuai kewenangan wilayah.',
        ));
    }

    public function pengaturan(): Response
    {
        return Inertia::render('admin-rw/Pengaturan', $this->baseProps(
            'Pengaturan RW',
            'Profil RW, struktur pengurus dan seksi, master RT, serta preferensi notifikasi.',
        ));
    }
}
