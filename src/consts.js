export const WT = {
  calendar: "calendar",
  groups: "groups",
  signups: "signup",
  alerts: "alerts",
};

export const AvailableWidgets = [
  {
    name: WT.calendar,
    title: "Calendars",
    newItemUrl: "/calendar/new",
  },
];

// Admin screens only. AvailableWidgets also feeds the block editor, where alerts
// must not be selectable.
export const AdminWidgets = [
  ...AvailableWidgets,
  {
    name: WT.alerts,
    title: "Event alerts",
    newItemUrl: "/alert/new",
  },
];

export const WidgetsNames = {
  [WT.calendar]: {
    title: "Calendars",
    singular: "Calendar",
  },
  [WT.alerts]: {
    title: "Event alerts",
    singular: "Event alert",
  },
};

export const AvailableTemplates = {
  [WT.calendar]: [
    {
      template: "monthly_view",
      label: "Monthly view",
    },
    {
      template: "events_list",
      label: "Events list",
    },
    {
      template: "card_view",
      label: "Cards (grid)",
    },
    {
      template: "card_list",
      label: "Cards (list)",
    },
    {
      template: "card_slider",
      label: "Slider",
    },
    {
      template: "weekly_view",
      label: "Weekly view",
    },
    {
      template: "detailed_list",
      label: "Detailed list",
    },
    {
      template: "bubble",
      label: "Tiles",
    },
  ],
  ["alert"]: [
    {
      template: "default",
      label: "Default",
    },
  ],
};
