<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class WargaPageTest extends TestCase
{
    /**
     * @return array<int, array{0: string, 1: string}>
     */
    public static function wargaPages(): array
    {
        return [
            ['/warga', 'warga/Dashboard'],
            ['/warga/keluarga', 'warga/Keluarga'],
            ['/warga/surat', 'warga/Surat'],
            ['/warga/iuran', 'warga/Iuran'],
            ['/warga/keuangan', 'warga/Keuangan'],
            ['/warga/kegiatan', 'warga/Kegiatan'],
            ['/warga/pengumuman', 'warga/Pengumuman'],
            ['/warga/aduan', 'warga/Aduan'],
            ['/warga/bansos', 'warga/Bansos'],
            ['/warga/profil', 'warga/Profil'],
        ];
    }

    /**
     * @dataProvider wargaPages
     */
    public function test_warga_pages_render_expected_inertia_component(string $path, string $component): void
    {
        $this->get($path)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component($component)
                ->has('meta.title')
                ->where('meta.description', fn ($description) => is_string($description) && $description !== '')
            );
    }
}
