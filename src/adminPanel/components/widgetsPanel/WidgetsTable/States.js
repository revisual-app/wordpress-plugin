/**
 * Loading, empty, no-results and error states for the calendars table.
 * Loading renders skeleton rows inside the live table so the toolbar, header
 * and column widths stay put — no full-page spinner swap.
 */

import React from "react";
import AddNewButton from "../../../../components/AddNewButton";
import { CalendarCheck01, AlertCircle, RefreshCcw01 } from "../../../../icons";
import { WidgetsNames } from "../../../../consts";
import appConfig from "../../../../config/appConfig";

const SKELETON_WIDTHS = [
	["70%", "80%", "92%", "60%"],
	["55%", "65%", "88%", "72%"],
	["64%", "72%", "84%", "58%"],
	["48%", "60%", "90%", "66%"],
	["60%", "70%", "86%", "62%"],
];

export const LoadingRows = ({ columns, label = "Loading calendars" }) => (
	<>
		{SKELETON_WIDTHS.map((widths, i) => (
			<tr
				key={`skeleton-${i}`}
				className={"rev--skeleton-row"}
				style={{ animationDelay: `${i * 0.12}s` }}
				aria-hidden={true}
			>
				{Array.from({ length: columns }, (_, c) => (
					<td key={c}>
						{c < widths.length ? (
							<span className={"rev--skeleton"} style={{ width: widths[c] }} />
						) : null}
					</td>
				))}
			</tr>
		))}
		<tr className={"screen-reader-text"}>
			<td colSpan={columns}>{label}</td>
		</tr>
	</>
);

/**
 * @param {number} props.columns
 * @param {boolean} props.filtering
 * @param {function} props.onClearFilters
 * @param {string=} props.title
 * @param {string|null=} props.filteringText  null leaves only the title
 * @returns {Element}
 * @constructor
 */
export const NoResultsState = ({
	columns,
	filtering,
	onClearFilters,
	title = "No calendars found",
	filteringText = "No calendar matches these filters. Try a different search or template.",
}) => {
	const text = filtering ? filteringText : "There is nothing to show here yet.";
	const description = text ? <p className={"rev--state-text"}>{text}</p> : null;

	return (
		<tr>
			<td colSpan={columns}>
				<div className={"rev--state rev--state_inline"}>
					<h3 className={"rev--state-title"}>{title}</h3>
					{description}
					{filtering ? (
						<button
							type={"button"}
							className={"rev--btn rev--btn_secondary"}
							onClick={onClearFilters}
						>
							Clear filters
						</button>
					) : null}
				</div>
			</td>
		</tr>
	);
};

export const EmptyState = ({ widgetType, onRefresh }) => (
	<div className={"rev--table-card"}>
		<div className={"rev--state"}>
			<span className={"rev--state-icon"}>
				<CalendarCheck01 size={24} />
			</span>
			<h3 className={"rev--state-title"}>
				No {WidgetsNames[widgetType].title.toLowerCase()} yet
			</h3>
			<p className={"rev--state-text"}>
				Build your first {WidgetsNames[widgetType].singular.toLowerCase()} in{" "}
				{appConfig.appName}, then come back here to copy its shortcode.
			</p>
			<div className={"rev--state-actions"}>
				<button
					type={"button"}
					className={"rev--btn rev--btn_secondary"}
					onClick={onRefresh}
				>
					<RefreshCcw01 size={16} />
					Refresh list
				</button>
				<AddNewButton widgetType={widgetType} />
			</div>
		</div>
	</div>
);

/**
 * @param {Object} props.error
 * @param {string=} props.error.message
 * @param {function} props.onRetry
 * @param {string=} props.title
 * @param {string=} props.fallbackText  shown when the error has no message
 * @returns {Element}
 * @constructor
 */
export const ErrorState = ({
	error,
	onRetry,
	title = "We could not load your calendars",
	fallbackText = `Calendars already on your site keep working. ${appConfig.appName} did not answer this request.`,
}) => (
	<div className={"rev--table-card"}>
		<div className={"rev--state"}>
			<span className={"rev--state-icon rev--state-icon_error"}>
				<AlertCircle size={24} />
			</span>
			<h3 className={"rev--state-title"}>{title}</h3>
			<p className={"rev--state-text"}>{error?.message || fallbackText}</p>
			<div className={"rev--state-actions"}>
				<button
					type={"button"}
					className={"rev--btn rev--btn_secondary"}
					onClick={onRetry}
				>
					<RefreshCcw01 size={16} />
					Try again
				</button>
			</div>
		</div>
	</div>
);
