/**
 * Switch that decides whether the alerts script loads on this site. Saves on click.
 */

import React from "react";
import { useCallback } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import classNames from "classnames";
import { toast } from "sonner";
import { useWPSettingsStore } from "../../../hooks/useWPSettings";
import AlertsNotice from "./AlertsNotice";

/**
 * @param {number} props.publishedCount  published alerts that target this site
 * @returns {Element}
 * @constructor
 */
const LoadAlertsCard = ({ publishedCount }) => {
  const { wpSettings, saveLoadAlerts } = useWPSettingsStore();
  const enabled = Boolean(wpSettings.model.loadAlerts);

  const saving = wpSettings.saveLoadAlerts;

  const onToggle = useCallback(async () => {
    if (saving) {
      return;
    }

    try {
      await saveLoadAlerts(!enabled);
    } catch (e) {
      toast.error(
        __("The setting could not be saved. Please try again.", "revisual"),
      );
    }
  }, [enabled, saving, saveLoadAlerts]);

  // aria-disabled, not disabled: a disabled button would drop keyboard focus on every save.
  return (
    <div className={"rev--card rev--card_switch"}>
      <div className={"rev--switch-row"}>
        <button
          type={"button"}
          role={"switch"}
          className={classNames("rev--switch", { "is-on": enabled })}
          aria-checked={enabled}
          aria-labelledby={"rev-load-alerts-title"}
          aria-describedby={"rev-load-alerts-description"}
          onClick={onToggle}
          aria-disabled={saving}
        >
          <span className={"rev--switch-knob"} />
        </button>
        <div>
          <h2 id={"rev-load-alerts-title"} className={"rev--switch-title"}>
            {__("Load event alerts on this site", "revisual")}
          </h2>
          <p
            id={"rev-load-alerts-description"}
            className={"rev--card-text rev--switch-text"}
          >
            {__(
              "Adds alerts JS to every page so your alerts can appear. If you don't use event alerts, leave this off to keep pages lighter.",
              "revisual",
            )}
          </p>
        </div>
      </div>
      <AlertsNotice enabled={enabled} count={publishedCount} />
    </div>
  );
};

export default LoadAlertsCard;
