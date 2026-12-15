import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import arLocale from "@fullcalendar/core/locales/ar";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTrophy,
  FaLayerGroup,
  FaCheckCircle,
  FaInfoCircle,
  FaClipboardList,
} from "react-icons/fa";
import Heading from "../Heading/Heading";
import classes from "./Calendar.module.css";
import { dataAosDuration } from "../../util/util";
import {
  COMPETITION_LEVELS,
  COMPETITION_LEVEL_LABELS_AR,
  EVENT_CATEGORIES,
  EVENT_CATEGORY_LABELS_AR,
  EVENT_STATUSES,
  EVENT_STATUS_LABELS_AR,
  filterListEvents,
  getFullCalendarEvents,
  getListEvents,
  parseCalendarDate,
} from "../../data/Calendar_data";

const ALL_FILTER = "all";

const formatDisplayDate = (isoDate, language) => {
  const date = parseCalendarDate(isoDate);
  if (!date) return "";
  return date.toLocaleDateString(language === "ar" ? "ar" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatListDateLabel = (event, language, isArabic) => {
  if (!event.start) {
    return event.remarks || (isArabic ? "التاريخ غير محدد" : "Date TBD");
  }

  const startLabel = formatDisplayDate(event.start, language);
  const endLabel = formatDisplayDate(event.end || event.start, language);
  if (startLabel === endLabel) return startLabel;
  return `${startLabel} – ${endLabel}`;
};

const Calender = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const monthEvents = useMemo(
    () => getFullCalendarEvents(isArabic),
    [isArabic]
  );

  const listEvents = useMemo(() => getListEvents(isArabic), [isArabic]);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [viewMode, setViewMode] = useState("month");
  const [categoryFilter, setCategoryFilter] = useState(ALL_FILTER);
  const [levelFilter, setLevelFilter] = useState(ALL_FILTER);
  const [statusFilter, setStatusFilter] = useState(ALL_FILTER);
  const isListView = viewMode === "list";

  const filteredListEvents = useMemo(
    () =>
      filterListEvents(listEvents, {
        category: categoryFilter,
        level: levelFilter,
        status: statusFilter,
      }),
    [listEvents, categoryFilter, levelFilter, statusFilter]
  );

  const initialDate = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcoming = monthEvents.find((event) => {
      const end = parseCalendarDate(event.extendedProps.inclusiveEnd);
      return end && end >= today;
    });
    return upcoming?.start || monthEvents[0]?.start || undefined;
  }, [monthEvents]);

  const hasActiveFilters =
    categoryFilter !== ALL_FILTER ||
    levelFilter !== ALL_FILTER ||
    statusFilter !== ALL_FILTER;

  const resetFilters = () => {
    setCategoryFilter(ALL_FILTER);
    setLevelFilter(ALL_FILTER);
    setStatusFilter(ALL_FILTER);
  };

  const openEventDetails = (event) => {
    setSelectedEvent({
      title: event.title,
      start: event.start,
      end: event.end || event.start,
      category: event.category,
      categoryLabel: event.categoryLabel,
      level: event.level,
      levelLabel: event.levelLabel,
      hostCountry: event.hostCountry,
      hostCity: event.hostCity,
      status: event.status,
      statusLabel: event.statusLabel,
      remarks: event.remarks,
    });
  };

  const closeModal = () => setSelectedEvent(null);

  useEffect(() => {
    if (!selectedEvent) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedEvent]);

  return (
    <div className={classes.main}>
      <div className="container">
        <Heading
          title={t("Scrf_calender_title")}
          subTitle={t("Scrf_calender_subtitle")}
        />

        <div
          className={classes.calendarLayout}
          data-aos="fade-up"
          data-aos-duration={dataAosDuration}
        >
          <div className={classes.calendarPane}>
            <div className={classes.viewToggle}>
              <button
                type="button"
                className={`${classes.viewButton} ${
                  !isListView ? classes.viewButtonActive : ""
                }`}
                onClick={() => setViewMode("month")}
              >
                {isArabic ? "شهر" : "Month"}
              </button>
              <button
                type="button"
                className={`${classes.viewButton} ${
                  isListView ? classes.viewButtonActive : ""
                }`}
                onClick={() => setViewMode("list")}
              >
                {isArabic ? "قائمة" : "List"}
              </button>
            </div>

            {isListView && (
              <div className={classes.filterBar}>
                <label className={classes.filterField}>
                  <span>{isArabic ? "الفئة" : "Event Category"}</span>
                  <select
                    value={categoryFilter}
                    onChange={(event) => setCategoryFilter(event.target.value)}
                  >
                    <option value={ALL_FILTER}>
                      {isArabic ? "الكل" : "All"}
                    </option>
                    {EVENT_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {isArabic
                          ? EVENT_CATEGORY_LABELS_AR[category] || category
                          : category}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={classes.filterField}>
                  <span>{isArabic ? "المستوى" : "Competition Level"}</span>
                  <select
                    value={levelFilter}
                    onChange={(event) => setLevelFilter(event.target.value)}
                  >
                    <option value={ALL_FILTER}>
                      {isArabic ? "الكل" : "All"}
                    </option>
                    {COMPETITION_LEVELS.map((level) => (
                      <option key={level} value={level}>
                        {isArabic
                          ? COMPETITION_LEVEL_LABELS_AR[level] || level
                          : level}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={classes.filterField}>
                  <span>{isArabic ? "الحالة" : "Event Status"}</span>
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                  >
                    <option value={ALL_FILTER}>
                      {isArabic ? "الكل" : "All"}
                    </option>
                    {EVENT_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {isArabic
                          ? EVENT_STATUS_LABELS_AR[status] || status
                          : status}
                      </option>
                    ))}
                  </select>
                </label>

                {hasActiveFilters && (
                  <button
                    type="button"
                    className={classes.filterReset}
                    onClick={resetFilters}
                  >
                    {isArabic ? "إعادة تعيين" : "Reset"}
                  </button>
                )}
              </div>
            )}

            {!isListView ? (
              <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                initialDate={initialDate}
                headerToolbar={{
                  left: "prev,next today",
                  center: "title",
                  right: "",
                }}
                buttonText={{
                  today: isArabic ? "اليوم" : "Today",
                }}
                locale={isArabic ? arLocale : "en"}
                direction={isArabic ? "rtl" : "ltr"}
                height="auto"
                events={monthEvents}
                editable={false}
                selectable={false}
                dayMaxEvents={3}
                moreLinkText={isArabic ? "المزيد" : "more"}
                eventDisplay="block"
                displayEventTime={false}
                eventClick={(info) => {
                  info.jsEvent.preventDefault();
                  openEventDetails({
                    title: info.event.title,
                    start: info.event.startStr?.slice(0, 10),
                    end: info.event.extendedProps?.inclusiveEnd,
                    ...info.event.extendedProps,
                  });
                }}
              />
            ) : (
              <div className={classes.listPanel}>
                <div className={classes.listMeta}>
                  {isArabic
                    ? `${filteredListEvents.length} فعالية`
                    : `${filteredListEvents.length} event${
                        filteredListEvents.length === 1 ? "" : "s"
                      }`}
                </div>

                {filteredListEvents.length === 0 ? (
                  <p className={classes.listEmpty}>
                    {isArabic
                      ? "لا توجد فعاليات مطابقة لعوامل التصفية"
                      : "No events match the selected filters"}
                  </p>
                ) : (
                  <ul className={classes.eventList}>
                    {filteredListEvents.map((event) => (
                      <li key={event.id}>
                        <button
                          type="button"
                          className={classes.eventListItem}
                          onClick={() => openEventDetails(event)}
                        >
                          <div className={classes.eventListMain}>
                            <strong>{event.title}</strong>
                            <span className={classes.eventListDate}>
                              {formatListDateLabel(event, i18n.language, isArabic)}
                            </span>
                          </div>
                          <div className={classes.eventListTags}>
                            <span>{event.categoryLabel}</span>
                            <span>{event.levelLabel}</span>
                            <span
                              className={`${classes.statusBadge} ${
                                event.status === "Tentative"
                                  ? classes.statusTentative
                                  : event.status === "TBC"
                                    ? classes.statusTbc
                                    : classes.statusConfirmed
                              }`}
                            >
                              {event.statusLabel}
                            </span>
                          </div>
                          {(event.hostCity || event.hostCountry) && (
                            <span className={classes.eventListLocation}>
                              {[event.hostCity, event.hostCountry]
                                .filter(Boolean)
                                .join(", ")}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedEvent && (
        <div
          className={classes.modalOverlay}
          onClick={closeModal}
          role="presentation"
        >
          <div
            className={classes.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wcs-event-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={classes.modalHeader}>
              <h3 id="wcs-event-modal-title" className={classes.modalTitle}>
                <FaClipboardList className={classes.modalTitleIcon} aria-hidden />
                {isArabic ? "تفاصيل الفعالية" : "Event details"}
              </h3>
              <button
                type="button"
                className={classes.modalClose}
                onClick={closeModal}
                aria-label={isArabic ? "إغلاق" : "Close"}
              >
                ×
              </button>
            </div>

            <div className={classes.modalBody}>
              <h4 className={classes.eventTitle}>{selectedEvent.title}</h4>

              <dl className={classes.eventMeta}>
                <div className={classes.metaRow}>
                  <span className={classes.metaIcon} aria-hidden>
                    <FaCalendarAlt />
                  </span>
                  <div>
                    <dt>{isArabic ? "التاريخ" : "Dates"}</dt>
                    <dd>
                      {selectedEvent.start
                        ? `${formatDisplayDate(
                            selectedEvent.start,
                            i18n.language
                          )} – ${formatDisplayDate(
                            selectedEvent.end || selectedEvent.start,
                            i18n.language
                          )}`
                        : selectedEvent.remarks ||
                          (isArabic ? "التاريخ غير محدد" : "Date TBD")}
                    </dd>
                  </div>
                </div>

                <div className={classes.metaRow}>
                  <span className={classes.metaIcon} aria-hidden>
                    <FaMapMarkerAlt />
                  </span>
                  <div>
                    <dt>{isArabic ? "الموقع" : "Location"}</dt>
                    <dd>
                      {[selectedEvent.hostCity, selectedEvent.hostCountry]
                        .filter(Boolean)
                        .join(", ") || (isArabic ? "يُحدد لاحقاً" : "TBC")}
                    </dd>
                  </div>
                </div>

                {selectedEvent.category && (
                  <div className={classes.metaRow}>
                    <span className={classes.metaIcon} aria-hidden>
                      <FaTrophy />
                    </span>
                    <div>
                      <dt>{isArabic ? "الفئة" : "Event Category"}</dt>
                      <dd>
                        {selectedEvent.categoryLabel || selectedEvent.category}
                      </dd>
                    </div>
                  </div>
                )}

                {selectedEvent.level && (
                  <div className={classes.metaRow}>
                    <span className={classes.metaIcon} aria-hidden>
                      <FaLayerGroup />
                    </span>
                    <div>
                      <dt>{isArabic ? "المستوى" : "Competition Level"}</dt>
                      <dd>
                        {selectedEvent.levelLabel || selectedEvent.level}
                      </dd>
                    </div>
                  </div>
                )}

                {selectedEvent.status && (
                  <div className={classes.metaRow}>
                    <span className={classes.metaIcon} aria-hidden>
                      <FaCheckCircle />
                    </span>
                    <div>
                      <dt>{isArabic ? "الحالة" : "Event Status"}</dt>
                      <dd>
                        <span
                          className={`${classes.statusBadge} ${
                            selectedEvent.status === "Tentative"
                              ? classes.statusTentative
                              : selectedEvent.status === "TBC"
                                ? classes.statusTbc
                                : classes.statusConfirmed
                          }`}
                        >
                          {selectedEvent.statusLabel || selectedEvent.status}
                        </span>
                      </dd>
                    </div>
                  </div>
                )}

                {selectedEvent.remarks && (
                  <div className={classes.metaRow}>
                    <span className={classes.metaIcon} aria-hidden>
                      <FaInfoCircle />
                    </span>
                    <div>
                      <dt>{isArabic ? "ملاحظات" : "Remarks"}</dt>
                      <dd className={classes.eventRemark}>
                        {selectedEvent.remarks}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calender;
