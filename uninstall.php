<?php
/**
 * Runs when the plugin is deleted from WordPress. Removes the options the plugin stored.
 *
 * @package Revisual
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

require_once __DIR__ . '/vendor/autoload.php';

Revisual\RevisualPluginStateManagement::uninstall();
