<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class LandingPageController extends Controller
{
    /**
     * Display the public RW landing page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Landing', [
            'meta' => [
                'title' => 'Portal Warga RW 05 Sukamaju',
                'description' => 'Portal resmi RW 05 Sukamaju: informasi warga, transparansi kas RT/RW, layanan surat pengantar digital, dan agenda lingkungan.',
            ],
        ]);
    }
}
