/**
 * Strip under the switch: how many published alerts the current setting affects.
 */

import React from "react";
import { __, _n, sprintf } from "@wordpress/i18n";
import classNames from "classnames";
import { AlertCircle, CheckCircle } from "../../../icons";

const offCopy = (count) => ({
  title: sprintf(
    /* translators: %d: number of published alerts. */
    _n(
      "%d published alert is not showing on this site.",
      "%d published alerts are not showing on this site.",
      count,
      "revisual",
    ),
    count,
  ),
  text: _n(
    "Turn this on to display it.",
    "Turn this on to display them.",
    count,
    "revisual",
  ),
});

const onCopy = (count) => ({
  title: __("Event alerts are on.", "revisual"),
  text: sprintf(
    /* translators: %d: number of published alerts. */
    _n(
      "%d published alert can appear on this site.",
      "%d published alerts can appear on this site.",
      count,
      "revisual",
    ),
    count,
  ),
});

/**
 * @param {boolean} props.enabled
 * @param {number} props.count
 * @returns {Element|null}
 * @constructor
 */
const AlertsNotice = ({ enabled, count }) => {
  if (!count) {
    return null;
  }

  const { title, text } = enabled ? onCopy(count) : offCopy(count);
  const Icon = enabled ? CheckCircle : AlertCircle;

  return (
    <div
      className={classNames("rev--strip", {
        "rev--strip_success": enabled,
        "rev--strip_warning": !enabled,
      })}
      role={"status"}
    >
      <Icon size={18} className={"rev--strip-icon"} />
      <p className={"rev--strip-text"}>
        <strong>{title}</strong> {text}
      </p>
    </div>
  );
};

export default AlertsNotice;
