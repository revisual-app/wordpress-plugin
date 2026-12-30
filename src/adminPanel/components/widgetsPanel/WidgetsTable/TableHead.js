/**
 * Sortable table header, shared by the calendars and event alerts tables.
 */

import React from "react";
import { useMemo } from "@wordpress/element";
import classNames from "classnames";

/**
 * @param {Object[]} props.columns
 * @param {string} props.columns[].name
 * @param {string} props.columns[].className
 * @param {function=} props.columns[].sort      makes the column sortable
 * @param {string=} props.columns[].label       screen reader text for a column without a name
 * @param {boolean=} props.columns[].hideLabel
 * @param {Object} props.sort
 * @param {string} props.sort.field             name of the sorted column
 * @param {string} props.sort.order             "asc" or "desc"
 * @param {function} props.onSort               receives the column name
 * @returns {Element}
 * @constructor
 */
const TableHead = ({ columns, sort, onSort }) => {
  const sortHandlers = useMemo(
    () => Object.fromEntries(columns.map((c) => [c.name, () => onSort(c.name)])),
    [columns, onSort],
  );

  const renderLabel = (column) => {
    if (column.sort) {
      const sorted = sort.field === column.name;

      return (
        <button
          type={"button"}
          className={classNames("rev--th-sort", { "is-sorted": sorted })}
          onClick={sortHandlers[column.name]}
          aria-label={`Sort by ${column.name}`}
        >
          {column.name}
          <i
            className={classNames(
              "rev--sort-caret",
              `rev--sort-caret_${sorted ? sort.order : "none"}`,
            )}
            aria-hidden={true}
          />
        </button>
      );
    }

    if (column.hideLabel) {
      return <span className={"screen-reader-text"}>{column.label}</span>;
    }

    return column.name;
  };

  const cells = columns.map((column) => (
    <th key={column.name || "actions"} className={column.className}>
      {renderLabel(column)}
    </th>
  ));

  return (
    <thead>
      <tr>{cells}</tr>
    </thead>
  );
};

export default TableHead;
