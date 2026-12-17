<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

abstract class BaseWargaController extends Controller
{
    /**
     * Shared page payload for the warga portal prototype.
     *
     * @return array<string, mixed>
     */
    protected function baseProps(string $title, string $description): array
    {
        return [
            'meta' => [
                'title' => "{$title} — Portal Warga",
                'description' => $description,
            ],
        ];
    }
}
