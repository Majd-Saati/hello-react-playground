/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import Heading from "../Heading/Heading";
import classes from "./Calendar.module.css";
import dots from "../../assets/images/dots.png";
import { dataAosDuration } from "../../util/util";
import { Calendar as CalendarIcon, Trophy, Users, Clock } from "lucide-react";

const Calender = () => {
  const { t, i18n } = useTranslation();
  const [date, setDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Static array of events based on the provided camel racing schedule
  const events = [
    {
      id: 1,
      start: new Date(2024, 5, 8), // June 8, 2024
      end: new Date(2024, 5, 10), // June 10, 2024
      title: t("Al-Mafareed Race"),
      type: "major",
    },
    {
      id: 2,
      start: new Date(2024, 6, 13), // July 13, 2024
      end: new Date(2024, 7, 2), // August 2, 2024
      title: t("Taif Season Races"),
      type: "season",
    },
    {
      id: 3,
      start: new Date(2024, 7, 10), // August 10, 2024
      end: new Date(2024, 8, 10), // September 10, 2024
      title: t("Crown Prince Camel Festival"),
      type: "festival",
    },
    {
      id: 4,
      start: new Date(2024, 8, 23), // September 23, 2024
      end: new Date(2024, 8, 23), // September 23, 2024
      title: t("National Day Race"),
      type: "special",
    },
    {
      id: 5,
      start: new Date(2024, 9, 11), // October 11, 2024
      end: new Date(2025, 3, 12), // April 12, 2025
      title: t("Al-Miadeen Race"),
      type: "major",
    },
    {
      id: 6,
      start: new Date(2024, 9, 1), // October 5, 2024
      end: new Date(2024, 9, 5), // October 5, 2024
      title: t("Saudi Camel Federation Cup"),
      type: "cup",
    },
    {
      id: 7,
      start: new Date(2024, 10, 1), // November 5, 2024
      end: new Date(2024, 10, 5), // November 5, 2024
      title: t("Saudi Camel Clubs Cup"),
      type: "cup",
    },
    {
      id: 8,
      start: new Date(2024, 11, 1), // December 5, 2024
      end: new Date(2024, 11, 5), // December 5, 2024
      title: t("Ministry of Sports Camel Cup"),
      type: "cup",
    },
    {
      id: 9,
      start: new Date(2025, 0, 4), // January 4, 2025
      end: new Date(2025, 1, 26), // February 26, 2025
      title: t("Hagan League"),
      type: "league",
    },
    {
      id: 10,
      start: new Date(2025, 0, 27), // January 27, 2025
      end: new Date(2025, 1, 5), // February 5, 2025
      title: t("Custodian of the Two Holy Mosques Camel Festival"),
      type: "festival",
    },
    {
      id: 11,
      start: new Date(2025, 3, 1), // April 1, 2025
      end: new Date(2025, 3, 30), // April 30, 2025
      title: t("AlUla Camel Cup"),
      type: "cup",
    },
  ];

  const onDateChange = (date) => {
    setDate(date);
  };

  // Check if a specific date falls within the start and end range of any event
  const isDateInRange = (date, start, end) => {
    return date >= start && date <= end;
  };

  // Get events for sidebar
  const upcomingEvents = events
    .filter(event => event.end >= new Date())
    .sort((a, b) => a.start - b.start)
    .slice(0, 8);

  // Render content for each day tile in the calendar
  const renderTileContent = ({ date, view }) => {
    // Get all events that occur on the current date
    const dayEvents = events.filter((event) =>
      isDateInRange(date, event.start, event.end)
    );

    // Render all events for the specific date
    return dayEvents.length > 0 && view === "month" ? (
      <div className={classes.eventList}>
        {dayEvents.slice(0, 3).map((event, index) => (
          <div 
            key={index} 
            className={classes.event}
            onClick={() => setSelectedEvent(event)}
            title={event.title}
          >
            <span>{event.title}</span>
          </div>
        ))}
        {dayEvents.length > 3 && (
          <div className={classes.event} style={{ fontSize: '10px' }}>
            +{dayEvents.length - 3} {t("more")}
          </div>
        )}
      </div>
    ) : null;
  };

  // Get localized day names for the calendar
  const getLocaleDayNames = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i - date.getDay());
      days.push(t(date.toLocaleDateString(i18n.language, { weekday: "short" })));
    }
    return days;
  };

  const localeDayNames = getLocaleDayNames();

  // Calculate stats
  const totalEvents = events.length;
  const activeEvents = events.filter(event => 
    event.start <= new Date() && event.end >= new Date()
  ).length;
  const upcomingEventsCount = events.filter(event => 
    event.start > new Date()
  ).length;

  return (
    <div className={classes.main}>
      <div className={classes.floatingElements}>
        <img className={`${classes.dots} ${classes.dotsUp}`} src={dots} alt="Decorative dots" />
        <img className={`${classes.dots} ${classes.dotsDown}`} src={dots} alt="Decorative dots" />
      </div>

      <div className={classes.container}>
        <div className={classes.headerSection}>
          <div className={classes.headerGlow}></div>
          <Heading title={t("SCRF Calendar")} subTitle={t("Championship Events & Racing Schedule")} />
        </div>

        {/* Stats Grid */}
        <div className={classes.statsGrid}>
          <div className={classes.statCard}>
            <h3 className={classes.statNumber}>{totalEvents}</h3>
            <p className={classes.statLabel}>{t("Total Events")}</p>
          </div>
          <div className={classes.statCard}>
            <h3 className={classes.statNumber}>{activeEvents}</h3>
            <p className={classes.statLabel}>{t("Active Now")}</p>
          </div>
          <div className={classes.statCard}>
            <h3 className={classes.statNumber}>{upcomingEventsCount}</h3>
            <p className={classes.statLabel}>{t("Upcoming")}</p>
          </div>
        </div>

        <div className={classes.calendarLayout}>
          <div className={classes.calendarMainWrapper}>
            <div className={classes.calendarWrapper} data-aos="fade-up" data-aos-duration={dataAosDuration}>
              <Calendar
                onChange={onDateChange}
                value={date}
                tileContent={renderTileContent}
                formatShortWeekday={(locale, date) => localeDayNames[date.getDay()]}
                calendarType="islamic"
                tileClassName={classes.title}
                showNeighboringMonth={false}
                prev2Label={null}
                next2Label={null}
                navigationLabel={({ date }) => (
                  <span>
                    {date.toLocaleDateString(i18n.language, { 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </span>
                )}
              />
            </div>
          </div>

          {/* Events Sidebar */}
          <div className={classes.sidebarWrapper} data-aos="fade-left" data-aos-duration={dataAosDuration}>
            <div className={classes.sidebarHeader}>
              <div className={classes.sidebarIcon}>
                <CalendarIcon size={18} />
              </div>
              <h3 className={classes.sidebarTitle}>{t("Upcoming Events")}</h3>
            </div>
            
            <div className={classes.eventsList}>
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => (
                  <div 
                    key={event.id} 
                    className={classes.sidebarEvent}
                    onClick={() => setSelectedEvent(event)}
                  >
                    <h4 className={classes.eventTitle}>{event.title}</h4>
                    <p className={classes.eventDate}>
                      {event.start.toLocaleDateString(i18n.language, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                      {event.start.getTime() !== event.end.getTime() && (
                        ` - ${event.end.toLocaleDateString(i18n.language, {
                          month: 'short',
                          day: 'numeric'
                        })}`
                      )}
                    </p>
                  </div>
                ))
              ) : (
                <div className={classes.noEvents}>
                  {t("No upcoming events")}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calender;