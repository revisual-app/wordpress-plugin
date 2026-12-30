/**
 * Table toolbar — search, template filter, availability segmented control.
 * Stays mounted while the list loads so the filters never disappear under you.
 */

import React from "react";
import { Spinner } from "@wordpress/components";
import { SearchLg, ChevronDown, XClose } from "../../../../icons";

const Segments = ["all", "published", "unavailable"];
const SegmentLabels = {
	all: "All",
	published: "Published",
	unavailable: "Unavailable",
};

const calendarsTotal = (total) =>
	`${total} ${total === 1 ? "calendar" : "calendars"}`;

/**
 * @param {string} props.query
 * @param {function} props.onQueryChange
 * @param {string=} props.template
 * @param {Object[]=} props.templateOptions        leave out to hide the template filter
 * @param {string} props.templateOptions[].label
 * @param {string} props.templateOptions[].value
 * @param {function=} props.onTemplateChange
 * @param {string} props.availability
 * @param {function} props.onAvailabilityChange
 * @param {Object} props.counts
 * @param {number} props.counts.all
 * @param {number} props.counts.published
 * @param {number} props.counts.unavailable
 * @param {number} props.total
 * @param {boolean} props.loading
 * @param {boolean=} props.showAvailability
 * @param {string=} props.searchPlaceholder
 * @param {string=} props.searchLabel
 * @param {string=} props.loadingLabel
 * @param {function=} props.formatTotal            turns the total into its label
 * @returns {Element}
 * @constructor
 */
const Toolbar = ({
	query,
	onQueryChange,
	template,
	templateOptions,
	onTemplateChange,
	availability,
	onAvailabilityChange,
	counts,
	total,
	loading,
	showAvailability = true,
	searchPlaceholder = "Search calendars",
	searchLabel = "Search calendars by name",
	loadingLabel = "Loading calendars",
	formatTotal = calendarsTotal,
}) => (
	<div className={"rev--toolbar"}>
		<div className={"rev--search"}>
			<SearchLg size={16} className={"rev--search-icon"} />
			<input
				type={"search"}
				className={"rev--search-input"}
				placeholder={searchPlaceholder}
				value={query}
				onChange={(e) => onQueryChange(e.target.value)}
				aria-label={searchLabel}
			/>
			{query ? (
				<button
					type={"button"}
					className={"rev--search-clear"}
					onClick={() => onQueryChange("")}
					aria-label={"Clear search"}
				>
					<XClose size={14} />
				</button>
			) : null}
		</div>

		{templateOptions ? (
			<div className={"rev--select"}>
				<select
					className={"rev--select-input"}
					value={template}
					onChange={(e) => onTemplateChange(e.target.value)}
					aria-label={"Filter by template"}
				>
					{templateOptions.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
				<ChevronDown size={16} className={"rev--select-caret"} />
			</div>
		) : null}

		{showAvailability ? (
			<div className={"rev--segmented"} role={"group"} aria-label={"Availability"}>
				{Segments.map((segment) => (
					<button
						key={segment}
						type={"button"}
						className={`rev--segment${
							availability === segment ? " is-active" : ""
						}`}
						aria-pressed={availability === segment}
						onClick={() => onAvailabilityChange(segment)}
					>
						{SegmentLabels[segment]}
						<span className={"rev--segment-count"}>{counts[segment]}</span>
					</button>
				))}
			</div>
		) : null}

		<div className={"rev--toolbar-meta"}>
			{loading ? (
				<>
					<Spinner />
					{loadingLabel}
				</>
			) : (
				formatTotal(total)
			)}
		</div>
	</div>
);

export default Toolbar;
