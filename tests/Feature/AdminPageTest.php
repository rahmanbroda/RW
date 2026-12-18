<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminPageTest extends TestCase
{
    /**
     * @return array<int, array{0: string, 1: string}>
     */
    public static function adminPages(): array
    {
        return [
            ['/admin', 'admin/Dashboard'],
            ['/admin/kependudukan', 'admin/Kependudukan'],
            ['/admin/surat', 'admin/Surat'],
            ['/admin/iuran', 'admin/Iuran'],
            ['/admin/kas', 'admin/Kas'],
            ['/admin/bansos', 'admin/Bansos'],
            ['/admin/kegiatan', 'admin/Kegiatan'],
            ['/admin/pengumuman', 'admin/Pengumuman'],
            ['/admin/aduan', 'admin/Aduan'],
            ['/admin/pengaturan', 'admin/Pengaturan'],
        ];
    }

    /**
     * @dataProvider adminPages
     */
    public function test_admin_pages_render_expected_inertia_component(string $path, string $component): void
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
