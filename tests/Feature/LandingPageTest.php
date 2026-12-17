<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LandingPageTest extends TestCase
{
    public function test_landing_page_is_accessible_to_guests(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Landing')
                ->has('meta.title')
            );
    }

    public function test_landing_page_shares_meta_description(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('meta.description', fn ($description) => is_string($description) && $description !== '')
            );
    }

    public function test_unknown_paths_redirect_to_landing_page(): void
    {
        $this->get('/halaman-tidak-ada')->assertRedirect(route('landing'));
    }
}
