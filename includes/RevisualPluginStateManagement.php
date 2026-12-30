<?php

namespace Revisual;

class RevisualPluginStateManagement {
	public static function activate() {
		add_option(RevisualOption::getName('RevApiKey'), '');
		add_option(RevisualOption::getName('LoadAlerts'), 0);
	}

	public static function deactivate() {
		update_option(RevisualOption::getName('RevApiKey'), '');
	}


	public static function uninstall() {
		if (!is_multisite()) {
			self::deleteOptions();

			return;
		}

		foreach (get_sites(['fields' => 'ids', 'number' => 0]) as $siteId) {
			switch_to_blog($siteId);
			self::deleteOptions();
			restore_current_blog();
		}
	}


	private static function deleteOptions() {
		delete_option(RevisualOption::getName('RevApiKey'));
		delete_option(RevisualOption::getName('LoadAlerts'));
	}
}
