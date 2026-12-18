<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminRwPageTest extends TestCase
{
    /**
     * @return array<int, array{0: string, 1: string}>
     */
    public static function adminRwPages(): array
    {
        return [
            ['/admin-rw', 'admin-rw/Dashboard'],
            ['/admin-rw/rt', 'admin-rw/MasterRt'],
            ['/admin-rw/kependudukan', 'admin-rw/Kependudukan'],
            ['/admin-rw/surat', 'admin-rw/Surat'],
            ['/admin-rw/iuran', 'admin-rw/Iuran'],
            ['/admin-rw/kas', 'admin-rw/Kas'],
            ['/admin-rw/bansos', 'admin-rw/Bansos'],
            ['/admin-rw/kegiatan', 'admin-rw/Kegiatan'],
            ['/admin-rw/pengumuman', 'admin-rw/Pengumuman'],
            ['/admin-rw/aduan', 'admin-rw/Aduan'],
            ['/admin-rw/pengaturan', 'admin-rw/Pengaturan'],
        ];
    }

    /**
     * @dataProvider adminRwPages
     */
    public function test_admin_rw_pages_render_expected_inertia_component(string $path, string $component): void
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
