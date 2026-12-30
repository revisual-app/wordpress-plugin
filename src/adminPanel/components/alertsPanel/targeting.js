/**
 * Turns an alert's page-targeting fields into what the "Shows on" column displays.
 */

import { __ } from "@wordpress/i18n";
import { widgetsFilter } from "../widgetsPanel/WidgetsTable";

// The custom path is matched as a regular expression, so it is only a page
// address when it has none of these characters.
const PATTERN_CHARACTERS = /[\\^$*+?()[\]{}|\s]/;

const parseUrl = (value) => {
  try {
    return new URL(value.includes("://") ? value : `https://${value}`);
  } catch (e) {
    return null;
  }
};

const hostnameOf = (value) => {
  const hostname = parseUrl(value)?.hostname || value;

  return hostname.toLowerCase().replace(/^www\./, "");
};

const pageLabelOf = (option) => {
  if (!option || option === "*") {
    return __("All pages", "revisual");
  }

  if (option === "/") {
    return __("Home page", "revisual");
  }

  return __("Specific page", "revisual");
};

/**
 * @param {Object} alert
 * @param {string|number=} alert.dcAPageToDisplay       website; 0 is the webapp's "Select website..."
 * @param {string=} alert.dcAPageToShowOnOption         "*", "/" or "custom"
 * @param {string=} alert.dcAPageToShowOn               path used with "custom"
 * @param {string} siteUrl                              address of this WordPress site
 * @returns {{label: string, address: string, url: string|null, isThisSite: boolean, isOtherSite: boolean}}
 */
export const describeTarget = (alert, siteUrl) => {
  const website = String(alert.dcAPageToDisplay || "").trim();

  if (!website || website === "0") {
    return {
      label: __("No website set", "revisual"),
      address: "",
      url: null,
      isThisSite: false,
      isOtherSite: false,
    };
  }

  const option = alert.dcAPageToShowOnOption;
  const path =
    option === "custom"
      ? String(alert.dcAPageToShowOn || "")
          .trim()
          .replace(/^\/+/, "")
      : "";
  const domain = website.replace(/\/+$/, "");
  const isThisSite = hostnameOf(website) === hostnameOf(siteUrl);

  // This site may run on http or a custom port, which the alert does not store.
  const origin = parseUrl(isThisSite ? siteUrl : domain)?.origin;
  const url =
    origin && !PATTERN_CHARACTERS.test(path) ? `${origin}/${path}` : null;

  return {
    label: pageLabelOf(option),
    address: path ? `${domain}/${path}` : domain,
    url,
    isThisSite,
    isOtherSite: !isThisSite,
  };
};

/**
 * @param {Object[]} alerts
 * @param {number} alerts[].available
 * @param {Object|null} alerts[].integration
 * @param {Object} alerts[].target
 * @param {boolean} alerts[].target.isThisSite
 * @returns {number} published alerts that target this site
 */
export const countPublishedHere = (alerts) =>
  alerts.filter((alert) => widgetsFilter(alert) && alert.target.isThisSite)
    .length;
