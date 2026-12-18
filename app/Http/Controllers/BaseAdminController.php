<?php

namespace App\Http\Controllers;

abstract class BaseAdminController extends Controller
{
    /**
     * Shared page payload for the admin RT portal prototype.
     *
     * @return array<string, mixed>
     */
    protected function baseProps(string $title, string $description): array
    {
        return [
            'meta' => [
                'title' => "{$title} — Admin RT 03",
                'description' => $description,
            ],
        ];
    }
}
