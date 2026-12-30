/**
 * Event alerts screen — the site-wide switch for the alerts script, over the list
 * of alerts and the pages they target.
 */

import React from "react";
import { useMemo } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import PageHeader from "../PageHeader";
import RefreshWidgetsList from "../../../components/RefreshWidgetsList";
import AddNewButton from "../../../components/AddNewButton";
import { useWidgetsStore } from "../../../hooks/useWidgets";
import { useWPSettingsStore } from "../../../hooks/useWPSettings";
import { WT } from "../../../consts";
import LoadAlertsCard from "./LoadAlertsCard";
import AlertsTable from "./AlertsTable";
import { countPublishedHere, describeTarget } from "./targeting";

const AlertsPanel = () => {
  const { widgets, fetchWidgets } = useWidgetsStore();
  const { wpSettings } = useWPSettingsStore();
  const siteUrl = wpSettings.model.pageUrl;

  const alerts = useMemo(
    () =>
      widgets.collection
        .filter((i) => i.widget_type === WT.alerts)
        .map((i) => ({ ...i, target: describeTarget(i, siteUrl) })),
    [widgets.collection, siteUrl],
  );

  const publishedCount = useMemo(
    () => (widgets.fetchSuccess ? countPublishedHere(alerts) : 0),
    [alerts, widgets.fetchSuccess],
  );

  const actions = useMemo(
    () => (
      <>
        <RefreshWidgetsList
          showLabel={true}
          title={__("Refresh event alerts list", "revisual")}
        />
        <AddNewButton widgetType={WT.alerts} />
      </>
    ),
    [],
  );

  return (
    <>
      <PageHeader
        title={__("Event alerts", "revisual")}
        subtitle={__(
          "See which page each alert appears on, and turn alerts on for this site.",
          "revisual",
        )}
        actions={actions}
      />
      <LoadAlertsCard publishedCount={publishedCount} />
      <AlertsTable
        alerts={alerts}
        loading={!widgets.fetchSuccess && !widgets.fetchError}
        error={widgets.fetchError}
        onRefresh={fetchWidgets}
      />
    </>
  );
};

export default AlertsPanel;
