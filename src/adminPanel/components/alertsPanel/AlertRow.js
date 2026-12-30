/**
 * One event alert: name + status, the page it shows on, timestamp, edit link.
 */

import React from "react";
import { __, sprintf } from "@wordpress/i18n";
import classNames from "classnames";
import appConfig from "../../../config/appConfig";
import { ArrowUpRight } from "../../../icons";
import { formatUpdated, statusOf } from "../widgetsPanel/WidgetsTable/rowHelpers";

/**
 * @param {Object} props.alert
 * @param {string} props.alert.uuid
 * @param {string} props.alert.name
 * @param {number} props.alert.available
 * @param {Object|null} props.alert.integration
 * @param {number|null} props.alert.modified     Unix timestamp, null when never edited
 * @param {Object} props.alert.target
 * @param {string} props.alert.target.label
 * @param {string} props.alert.target.address
 * @param {string|null} props.alert.target.url
 * @param {boolean} props.alert.target.isOtherSite
 * @returns {Element}
 * @constructor
 */
const AlertRow = ({ alert }) => {
  const { target } = alert;
  const status = statusOf(alert);

  const statusBadge =
    status.tone !== "success" ? (
      <span className={classNames("rev--badge", `rev--badge_${status.tone}`)}>
        {status.label}
      </span>
    ) : null;

  const otherSiteBadge = target.isOtherSite ? (
    <span className={"rev--badge rev--badge_neutral"}>
      {__("Another website", "revisual")}
    </span>
  ) : null;

  const addressText = target.url ? (
    <a
      className={"rev--target-link"}
      href={target.url}
      target={"_blank"}
      rel={"noreferrer"}
    >
      {target.address}
    </a>
  ) : (
    target.address
  );

  const address = target.address ? (
    <span className={"rev--target-address"}>{addressText}</span>
  ) : null;

  return (
    <tr>
      <td className={"rev--col-name"}>
        <span className={"rev--row-name"}>
          <i
            className={classNames("rev--dot", `rev--dot_${status.tone}`)}
            aria-hidden={true}
          />
          <span className={"rev--row-name-text"} title={alert.name}>
            {alert.name}
          </span>
          <span className={"screen-reader-text"}>{status.label}</span>
        </span>
        {statusBadge}
      </td>

      <td className={"rev--col-target"}>
        <span className={"rev--target-page"}>
          {target.label}
          {otherSiteBadge}
        </span>
        {address}
      </td>

      <td className={"rev--col-updated"}>
        {alert.modified ? formatUpdated(alert.modified) : "—"}
      </td>

      <td className={"rev--col-edit"}>
        <a
          className={"rev--row-link"}
          href={`${appConfig.appUrl}/alert/${alert.uuid}`}
          target={`_edit-${alert.uuid}`}
          aria-label={sprintf(
            /* translators: %s: alert name. */
            __("Edit %s", "revisual"),
            alert.name,
          )}
        >
          {__("Edit", "revisual")}
          <ArrowUpRight size={14} />
        </a>
      </td>
    </tr>
  );
};

export default AlertRow;
