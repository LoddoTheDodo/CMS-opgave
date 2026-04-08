<?php
if (!defined('ABSPATH')) exit;

/* Shortcode: [velkomst navn="Verden"]*/
function velkomst_shortcode($atts) {
    $atts = shortcode_atts(
        ['navn' => 'Besøgende'],
        $atts,
        'velkomst'
    );
    $navn = esc_html($atts['navn']);
    return "<p class='velkomst-besked'>Velkommen <strong>{$navn}</strong>! Welcome to my sick plugin!</p>";
}
add_shortcode('velkomst', 'velkomst_shortcode');

/*Tilføj simpel CSS til shortcode-outputtet*/
function velkomst_styles() {
    echo "<style>
        .velkomst-besked {
            background: #f0f8ff;
            border-left: 4px solid #222;
            padding: 0.8rem 1rem;
            margin: 1rem 0;
            font-size: 1rem;
        }
    </style>";
}
add_action('wp_head', 'velkomst_styles');