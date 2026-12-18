<?php

namespace App\Http\Controllers;

abstract class BaseAdminRwController extends Controller
{
    /**
     * Shared page payload for the admin RW portal prototype.
     *
     * @return array<string, mixed>
     */
    protected function baseProps(string $title, string $description): array
    {
        return [
            'meta' => [
                'title' => "{$title} — Admin RW 05",
                'description' => $description,
            ],
        ];
    }
}
