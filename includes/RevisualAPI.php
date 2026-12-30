<?php

namespace Revisual;

class RevisualAPI {

	public function __construct() {
		add_action('rest_api_init', [$this, "registerRestRoutes"]);
	}


	/**
	 * @return void
	 */
	public static function registerRestRoutes() {

		// register_rest_route() handles more arguments but we are going to stick to the basics for now.

		register_rest_route('revisual/v1', '/disconnect', array(
			// By using this constant we ensure that when the WP_REST_Server changes our readable endpoints will work as intended.
			'methods'             => \WP_REST_Server::EDITABLE,
			// Here we register our callback. The callback is fired when this endpoint is matched by the WP_REST_Server class.
			'callback'            => [RevisualAPI::class, "disconnect"],
			'permission_callback' => function() {
				return current_user_can('manage_options');
			}
		));

		register_rest_route('revisual/v1', '/settings', array(
			// By using this constant we ensure that when the WP_REST_Server changes our readable endpoints will work as intended.
			'methods'             => \WP_REST_Server::READABLE,
			// Here we register our callback. The callback is fired when this endpoint is matched by the WP_REST_Server class.
			'callback'            => [RevisualAPI::class, "settings"],
			'permission_callback' => function() {
				return current_user_can('manage_options');
			}
		));

		register_rest_route('revisual/v1', '/settings', array(
			'methods'             => \WP_REST_Server::EDITABLE,
			'callback'            => [RevisualAPI::class, "updateSettings"],
			'permission_callback' => function() {
				return current_user_can('manage_options');
			},
			'args'                => [
				'loadAlerts' => [
					'type'              => 'boolean',
					'required'          => true,
					// Core's boolean check also accepts "true", "1" and 1.
					'validate_callback' => function($value) {
						return is_bool($value);
					},
				],
			],
		));
	}


	/**
	 * @return \WP_Error|\WP_HTTP_Response|\WP_REST_Response
	 */
	public static function settings() {


		return rest_ensure_response(
			[
				'callbackUrl' => wp_nonce_url(get_bloginfo("url") . "/wp-content/plugins/revisual/auth.php"),
				'RevApiKey'   => RevisualOption::getValue('RevApiKey'),
				'version'     => get_bloginfo("version"),
				'authUrl'     => RevisualAuthentication::getAuthRequestUrl(),
				'adminEmail'  => get_bloginfo("admin_email"),
				'pageTitle'   => get_bloginfo("title"),
				'pageUrl'     => get_bloginfo("url"),
				'loadAlerts'  => RevisualOption::isLoadAlertsEnabled(),
			]
		);

	}


	/**
	 * @param \WP_REST_Request $request
	 *
	 * @return \WP_Error|\WP_HTTP_Response|\WP_REST_Response
	 */
	public static function updateSettings(\WP_REST_Request $request) {

		$loadAlerts = $request->get_param('loadAlerts');

		update_option(RevisualOption::getName('LoadAlerts'), $loadAlerts ? 1 : 0);

		// update_option() also returns false when the value has not changed, so compare the stored value instead.
		if (RevisualOption::isLoadAlertsEnabled() !== $loadAlerts) {
			return new \WP_Error(
				'revisual_settings_not_saved',
				__('The setting could not be saved.', 'revisual'),
				['status' => 500]
			);
		}

		return rest_ensure_response(['loadAlerts' => $loadAlerts]);

	}


	/**
	 * @return \WP_Error|\WP_HTTP_Response|\WP_REST_Response
	 */
	public static function disconnect() {


		return rest_ensure_response(['requestUrl' => RevisualAuthentication::getRevokeRequestUrl()]);

	}


}
