import React from "react";
import { __ } from "@wordpress/i18n";
import appConfig from "../../../config/appConfig";
import { ArrowUpRight, Bell01 } from "../../../icons";

const NoAlertsState = () => (
  <div className={"rev--table-card"}>
    <div className={"rev--state rev--state_alerts"}>
      <span className={"rev--state-icon rev--state-icon_neutral"}>
        <Bell01 size={24} />
      </span>
      <div className={"rev--state-body"}>
        <h3 className={"rev--state-title"}>
          {__("No event alerts yet", "revisual")}
        </h3>
        <p className={"rev--state-text"}>
          {__(
            "Create an alert in Revisual and choose the page it appears on. It will be listed here.",
            "revisual",
          )}
        </p>
      </div>
      <a
        className={"rev--btn rev--btn_secondary"}
        href={appConfig.appUrl}
        target={"_revisual"}
      >
        {__("Open Revisual", "revisual")}
        <ArrowUpRight size={16} />
      </a>
    </div>
  </div>
);

export default NoAlertsState;
