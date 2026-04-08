<?php
// Aktiver WordPress tema-funktioner

function tema_setup() {
    // Tilføj støtte til titel-tag
    add_theme_support('title-tag');
    // Tilføj støtte til udvalgte billeder
    add_theme_support('post-thumbnails');
    // Registrer navigationsmenu
    register_nav_menus([
        'hoved-menu' => __('Hoved Menu', 'minimal-cms-tema'),
    ]);
}
add_action('after_setup_theme', 'tema_setup');

// Indlæs stilark
function tema_scripts() {
    wp_enqueue_style('tema-stil', get_stylesheet_uri());
}
add_action('wp_enqueue_scripts', 'tema_scripts');