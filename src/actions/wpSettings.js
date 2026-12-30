import apiFetch from "@wordpress/api-fetch";
import { createAsyncThunk } from "@reduxjs/toolkit";

/**
 * Fetches the WordPress settings.
 * @returns {(function(*): Promise<void>)|*}
 */
export const fetchWPSettings = createAsyncThunk(
	"wpSettings/fetch",
	async (_, { rejectWithValue }) => {
		// return await apiFetch({ path: "/revisual/v1/settings" });
		try {
			return await apiFetch({ path: "/revisual/v1/settings" });
		} catch (e) {
			console.error("REVISUAL: Error reading /revisual/v1/settings", e);
			throw rejectWithValue({
				message: e.message || "Error fetching WordPress settings",
				data: e.data || null,
				code: e.code || null,
			});
		}
	}
);

/**
 * Turns loading of the event alerts script on or off for the whole site.
 */
export const saveLoadAlerts = createAsyncThunk(
	"wpSettings/saveLoadAlerts",
	async (loadAlerts, { rejectWithValue }) => {
		try {
			return await apiFetch({
				path: "/revisual/v1/settings",
				method: "POST",
				data: { loadAlerts },
			});
		} catch (e) {
			console.error("REVISUAL: Error saving /revisual/v1/settings", e);
			return rejectWithValue({
				message: e.message || "Error saving WordPress settings",
				data: e.data || null,
				code: e.code || null,
			});
		}
	}
);
