/**
 * World Camelids Sport — Annual Events Calendar
 * Source: 261203_WCS Annual Events Calendar_v2
 * Dropdown lists: Event Category / Competition Level / Event Status
 */

/** Official Event Category values */
export const EVENT_CATEGORIES = [
  "Championships",
  "General Assembly",
  "Other",
];

/** Official Competition Level values */
export const COMPETITION_LEVELS = [
  "Asian",
  "European",
  "African",
  "International",
  "N/A",
];

/** Official Event Status values */
export const EVENT_STATUSES = [
  "Confirmed",
  "Tentative",
  "TBC",
];

export const EVENT_CATEGORY_LABELS_AR = {
  Championships: "بطولات",
  "General Assembly": "الجمعية العمومية",
  Other: "أخرى",
};

export const COMPETITION_LEVEL_LABELS_AR = {
  Asian: "آسيوي",
  European: "أوروبي",
  African: "أفريقي",
  International: "دولي",
  "N/A": "غير منطبق",
};

export const EVENT_STATUS_LABELS_AR = {
  Confirmed: "مؤكد",
  Tentative: "مبدئي",
  TBC: "يُحدد لاحقاً",
};

/**
 * Exact rows from the Excel sheet (header row 3).
 * Empty Competition Level → N/A. Missing End Date → same as Start Date.
 * Asian Championship 2027 has no start/end dates in the sheet.
 */
export const calendarEvents = [
  {
    id: "wcs-2026-asian-championship",
    year: 2026,
    title: "Asian Championship",
    titleAr: "البطولة الآسيوية",
    category: "Championships",
    level: "Asian",
    hostCountry: "United Arab Emirates",
    hostCity: "Abu Dhabi",
    start: "2026-11-28",
    end: "2026-11-28",
    status: "Confirmed",
    remarks: null,
  },
  {
    id: "wcs-2026-king-abdulaziz-festival",
    year: 2026,
    title: "King Abdulaziz Festival",
    titleAr: "مهرجان الملك عبدالعزيز",
    category: "Other",
    level: "International",
    hostCountry: "Saudi Arabia",
    hostCity: "Riyadh",
    start: "2026-12-13",
    end: "2026-12-31",
    status: "Confirmed",
    remarks: "Festival will begin December 1st, 2026",
  },
  {
    id: "wcs-2027-kings-cup",
    year: 2027,
    title: "Custodian of the Two Holy Mosques Camel Festival (King's Cup)",
    titleAr: "مهرجان خادم الحرمين الشريفين للهجن (كأس الملك)",
    category: "Other",
    level: "International",
    hostCountry: "Saudi Arabia",
    hostCity: "Riyadh",
    start: "2027-01-25",
    end: "2027-02-03",
    status: "Confirmed",
    remarks: null,
  },
  {
    id: "wcs-2027-african-games",
    year: 2027,
    title: "African Games",
    titleAr: "الألعاب الأفريقية",
    category: "Championships",
    level: "African",
    hostCountry: "Egypt",
    hostCity: "Cairo",
    start: "2027-08-27",
    end: "2027-09-10",
    status: "Confirmed",
    remarks: null,
  },
  {
    id: "wcs-2027-crown-prince-festival",
    year: 2027,
    title: "Crown Prince Camel Festival",
    titleAr: "مهرجان سمو ولي العهد للهجن",
    category: "Other",
    level: "International",
    hostCountry: "Saudi Arabia",
    hostCity: "Taif",
    start: "2027-09-03",
    end: "2027-09-11",
    status: "Confirmed",
    remarks: null,
  },
  {
    id: "wcs-2027-arab-games",
    year: 2027,
    title: "Arab Games",
    titleAr: "الألعاب العربية",
    category: "Other",
    level: "International",
    hostCountry: "Bahrain",
    hostCity: "Manama",
    start: "2027-10-20",
    end: "2027-10-31",
    status: "Confirmed",
    remarks: null,
  },
  {
    id: "wcs-2027-african-championships",
    year: 2027,
    title: "African Championships (Racing)",
    titleAr: "البطولة الأفريقية (سباقات)",
    category: "Championships",
    level: "African",
    hostCountry: "Egypt",
    hostCity: "Sharm El Sheikh",
    start: "2027-01-15",
    end: "2027-01-15",
    status: "Confirmed",
    remarks: null,
  },
  {
    id: "wcs-2027-general-assembly",
    year: 2027,
    title: "General Assembly",
    titleAr: "الجمعية العمومية",
    category: "General Assembly",
    level: "N/A",
    hostCountry: "Egypt",
    hostCity: "Sharm El Sheikh",
    start: "2027-01-13",
    end: "2027-01-17",
    status: "Confirmed",
    remarks: null,
  },
  {
    id: "wcs-2027-international-championship",
    year: 2027,
    title: "International Championship",
    titleAr: "البطولة الدولية",
    category: "Championships",
    level: "International",
    hostCountry: null,
    hostCity: null,
    start: "2027-11-10",
    end: "2027-11-15",
    status: "Confirmed",
    remarks: "Host country and city TBD",
  },
  {
    id: "wcs-2027-asian-championship",
    year: 2027,
    title: "Asian Championship",
    titleAr: "البطولة الآسيوية",
    category: "Championships",
    level: "Asian",
    hostCountry: "United Arab Emirates",
    hostCity: "Abu Dhabi",
    start: null,
    end: null,
    status: "Confirmed",
    remarks: "May 2027; exact dates to be added",
  },
  {
    id: "wcs-2027-european-championship",
    year: 2027,
    title: "European Championship",
    titleAr: "البطولة الأوروبية",
    category: "Championships",
    level: "European",
    hostCountry: "Egypt",
    hostCity: "Sharm El Sheikh",
    start: "2027-01-15",
    end: "2027-01-15",
    status: "Confirmed",
    remarks: null,
  },
];

const normalizeLevel = (level) =>
  level && COMPETITION_LEVELS.includes(level) ? level : "N/A";

const normalizeCategory = (category) =>
  EVENT_CATEGORIES.includes(category) ? category : "Other";

const normalizeStatus = (status) =>
  EVENT_STATUSES.includes(status) ? status : "Confirmed";

export const localizeCategory = (category, isArabic = false) => {
  const value = normalizeCategory(category);
  if (!isArabic) return value;
  return EVENT_CATEGORY_LABELS_AR[value] || value;
};

export const localizeLevel = (level, isArabic = false) => {
  const value = normalizeLevel(level);
  if (!isArabic) return value;
  return COMPETITION_LEVEL_LABELS_AR[value] || value;
};

export const localizeStatus = (status, isArabic = false) => {
  const value = normalizeStatus(status);
  if (!isArabic) return value;
  return EVENT_STATUS_LABELS_AR[value] || value;
};

const toNormalizedEvent = (event, isArabic = false) => {
  const category = normalizeCategory(event.category);
  const level = normalizeLevel(event.level);
  const status = normalizeStatus(event.status);

  return {
    id: event.id,
    year: event.year,
    title: isArabic && event.titleAr ? event.titleAr : event.title,
    titleEn: event.title,
    category,
    categoryLabel: localizeCategory(category, isArabic),
    level,
    levelLabel: localizeLevel(level, isArabic),
    hostCountry: event.hostCountry || null,
    hostCity: event.hostCity || null,
    start: event.start || null,
    end: event.end || event.start || null,
    status,
    statusLabel: localizeStatus(status, isArabic),
    remarks: event.remarks || null,
    hasDates: Boolean(event.start),
  };
};

/** Parse YYYY-MM-DD as a local Date at midnight. */
export const parseCalendarDate = (isoDate) => {
  if (!isoDate) return null;
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
};

/** Add one day to an ISO date string (YYYY-MM-DD). */
export const addOneDayIso = (isoDate) => {
  const date = parseCalendarDate(isoDate);
  if (!date) return null;
  date.setDate(date.getDate() + 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/** All normalized events for list + filtering (includes undated rows). */
export const getListEvents = (isArabic = false) =>
  calendarEvents
    .map((event) => toNormalizedEvent(event, isArabic))
    .sort((a, b) => {
      if (!a.start && !b.start) return a.year - b.year || a.title.localeCompare(b.title);
      if (!a.start) return 1;
      if (!b.start) return -1;
      return a.start.localeCompare(b.start) || a.title.localeCompare(b.title);
    });

/** Filter list events by official dropdown values. */
export const filterListEvents = (
  events,
  { category = "all", level = "all", status = "all" } = {}
) =>
  events.filter((event) => {
    const matchCategory = category === "all" || event.category === category;
    const matchLevel = level === "all" || event.level === level;
    const matchStatus = status === "all" || event.status === status;
    return matchCategory && matchLevel && matchStatus;
  });

/** Events with Date objects ready for the home calendar. */
export const getCalendarEvents = () =>
  getListEvents()
    .filter((event) => event.start)
    .map((event) => ({
      ...event,
      start: parseCalendarDate(event.start),
      end: parseCalendarDate(event.end || event.start),
    }));

/**
 * FullCalendar-ready events (dated rows only).
 * Note: FullCalendar all-day `end` is exclusive, so we add one day.
 */
export const getFullCalendarEvents = (isArabic = false) =>
  getListEvents(isArabic)
    .filter((event) => event.start)
    .map((event) => {
      const inclusiveEnd = event.end || event.start;
      return {
        id: event.id,
        title: event.title,
        start: event.start,
        end: addOneDayIso(inclusiveEnd),
        allDay: true,
        classNames: ["wcs-event"],
        extendedProps: {
          category: event.category,
          categoryLabel: event.categoryLabel,
          level: event.level,
          levelLabel: event.levelLabel,
          hostCountry: event.hostCountry,
          hostCity: event.hostCity,
          status: event.status,
          statusLabel: event.statusLabel,
          remarks: event.remarks,
          inclusiveEnd,
        },
      };
    });

export default calendarEvents;
