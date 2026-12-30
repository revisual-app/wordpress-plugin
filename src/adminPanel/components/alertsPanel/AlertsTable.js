/**
 * Event alerts list — the calendars table's toolbar, header, pagination and states
 * with alert wording and a "Shows on" column.
 */

import React from "react";
import { useCallback, useEffect, useMemo, useState } from "@wordpress/element";
import { __, _n, sprintf } from "@wordpress/i18n";
import { Availability } from "../widgetsPanel/WidgetsTable";
import Toolbar from "../widgetsPanel/WidgetsTable/Toolbar";
import TableHead from "../widgetsPanel/WidgetsTable/TableHead";
import Pagination from "../widgetsPanel/WidgetsTable/Pagination";
import {
  ErrorState,
  LoadingRows,
  NoResultsState,
} from "../widgetsPanel/WidgetsTable/States";
import AlertRow from "./AlertRow";
import NoAlertsState from "./NoAlertsState";

const PAGE_SIZE = 10;

const Columns = [
  {
    name: __("Name", "revisual"),
    className: "rev--col-name",
    sort: (a, b) => a.name.localeCompare(b.name),
  },
  { name: __("Shows on", "revisual"), className: "rev--col-target" },
  {
    name: __("Last updated", "revisual"),
    className: "rev--col-updated",
    sort: (a, b) => a.modified - b.modified,
  },
  {
    name: "",
    className: "rev--col-edit",
    label: __("Edit", "revisual"),
    hideLabel: true,
  },
];

const DefaultSort = { field: Columns[2].name, order: "desc" };

const formatTotal = (total) =>
  sprintf(
    /* translators: %d: number of event alerts. */
    _n("%d event alert", "%d event alerts", total, "revisual"),
    total,
  );

const matchesQuery = (alert, query) =>
  [alert.name, alert.target.label, alert.target.address].some((value) =>
    value.toLowerCase().includes(query),
  );

/**
 * @param {Object[]} props.alerts
 * @param {string} props.alerts[].uuid
 * @param {string} props.alerts[].name
 * @param {number} props.alerts[].available
 * @param {Object|null} props.alerts[].integration
 * @param {number|null} props.alerts[].modified
 * @param {Object} props.alerts[].target         see describeTarget()
 * @param {string} props.alerts[].target.label
 * @param {string} props.alerts[].target.address
 * @param {string|null} props.alerts[].target.url
 * @param {boolean} props.alerts[].target.isThisSite
 * @param {boolean} props.alerts[].target.isOtherSite
 * @param {boolean} props.loading
 * @param {Object|null} props.error
 * @param {string=} props.error.message
 * @param {function} props.onRefresh
 * @returns {Element}
 * @constructor
 */
const AlertsTable = ({ alerts, loading, error, onRefresh }) => {
  const [availability, setAvailability] = useState(Availability.all.name);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(DefaultSort);
  const [page, setPage] = useState(1);

  const searched = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return alerts.filter((alert) => matchesQuery(alert, normalizedQuery));
  }, [alerts, query]);

  const counts = useMemo(
    () => ({
      all: searched.length,
      published: searched.filter(Availability.published.filter).length,
      unavailable: searched.filter(Availability.unavailable.filter).length,
    }),
    [searched],
  );

  const rows = useMemo(() => {
    const { sort: compare } = Columns.find((c) => c.name === sort.field);
    const direction = sort.order === "asc" ? 1 : -1;

    return searched
      .filter(Availability[availability].filter)
      .sort((a, b) => direction * compare(a, b));
  }, [searched, availability, sort]);

  useEffect(() => setPage(1), [availability, query]);

  const onSort = useCallback((field) => {
    setSort((prev) => ({
      field,
      order: prev.field === field && prev.order === "asc" ? "desc" : "asc",
    }));
  }, []);

  const onClearFilters = useCallback(() => {
    setQuery("");
    setAvailability(Availability.all.name);
  }, []);

  if (error) {
    return (
      <ErrorState
        error={error}
        onRetry={onRefresh}
        title={__("We could not load your event alerts", "revisual")}
        fallbackText={__(
          "Revisual did not answer this request. You can still turn event alerts on or off for this site.",
          "revisual",
        )}
      />
    );
  }

  if (!loading && !alerts.length) {
    return <NoAlertsState />;
  }

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);

  const renderBody = () => {
    if (loading) {
      return (
        <LoadingRows
          columns={Columns.length}
          label={__("Loading event alerts", "revisual")}
        />
      );
    }

    if (!rows.length) {
      return (
        <NoResultsState
          columns={Columns.length}
          onClearFilters={onClearFilters}
          filtering={true}
          title={__("No event alerts match your search.", "revisual")}
          filteringText={null}
        />
      );
    }

    return rows
      .slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
      .map((alert) => <AlertRow key={alert.uuid} alert={alert} />);
  };

  const body = renderBody();

  const pagination =
    !loading && pageCount > 1 ? (
      <Pagination
        page={currentPage}
        pageCount={pageCount}
        onChange={setPage}
        label={__("Event alerts pages", "revisual")}
      />
    ) : null;

  return (
    <div className={"rev--table-card"}>
      <Toolbar
        query={query}
        onQueryChange={setQuery}
        availability={availability}
        onAvailabilityChange={setAvailability}
        counts={counts}
        total={rows.length}
        loading={loading}
        searchPlaceholder={__("Search event alerts", "revisual")}
        searchLabel={__("Search event alerts by name or page", "revisual")}
        loadingLabel={__("Loading event alerts", "revisual")}
        formatTotal={formatTotal}
      />

      <div className={"rev--table-scroll"}>
        <table className={"rev--table rev--table_alerts"}>
          <TableHead columns={Columns} sort={sort} onSort={onSort} />
          <tbody>{body}</tbody>
        </table>
      </div>

      {pagination}
    </div>
  );
};

export default AlertsTable;
