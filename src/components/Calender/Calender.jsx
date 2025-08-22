/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import Heading from "../Heading/Heading";
import classes from "./Calendar.module.css";
import dots from "../../assets/images/dots.png";
import { dataAosDuration } from "../../util/util";
// eslint-disable-next-line react/prop-types

const Calender = () => {
  const { t, i18n } = useTranslation();
  const [date, setDate] = useState(new Date());

  // Static array of events based on the provided camel racing schedule
  const events = [
    {
      start: new Date(2024, 5, 8), // June 8, 2024
      end: new Date(2024, 5, 10), // June 10, 2024
      title: t("Al-Mafareed Race"),
    },
    {
      start: new Date(2024, 6, 13), // July 13, 2024
      end: new Date(2024, 7, 2), // August 2, 2024
      title: t("Taif Season Races"),
    },
    {
      start: new Date(2024, 7, 10), // August 10, 2024
      end: new Date(2024, 8, 10), // September 10, 2024
      title: t("Crown Prince Camel Festival"),
    },
    {
      start: new Date(2024, 8, 23), // September 23, 2024
      end: new Date(2024, 8, 23), // September 23, 2024
      title:t("National Day Race"),
    },
    {
      start: new Date(2024, 9, 11), // October 11, 2024
      end: new Date(2025, 3, 12), // April 12, 2025
      title: t("Al-Miadeen Race"),
    },
    {
      start: new Date(2024, 9, 1), // October 5, 2024
      end: new Date(2024, 9, 5), // October 5, 2024
      title:t("Saudi Camel Federation Cup"),
    },
    {
      start: new Date(2024, 10, 1), // November 5, 2024
      end: new Date(2024, 10, 5), // November 5, 2024
      title: t("Saudi Camel Clubs Cup"),
      // NOT WORK
    },
    {
      start: new Date(2024, 11, 1), // December 5, 2024
      end: new Date(2024, 11, 5), // December 5, 2024
      title: t("Ministry of Sports Camel Cup"),
      // NOT WORK
    },
    {
      start: new Date(2025, 0, 4), // January 4, 2025
      end: new Date(2025, 1, 26), // February 26, 2025
      title:t("Hagan League"),
      // NOT WORK
    },
    {
      start: new Date(2025, 0, 27), // January 27, 2025
      end: new Date(2025, 1, 5), // February 5, 2025
      title: t("Custodian of the Two Holy Mosques Camel Festival"),
      // NOT WORK
    },
    {
      start: new Date(2025, 3, 1), // April 1, 2025
      end: new Date(2025, 3, 30), // April 30, 2025
      title:t("AlUla Camel Cup"),
    },
  ];

  const onDateChange = (date) => {
    setDate(date);
  };

  // Check if a specific date falls within the start and end range of any event
  const isDateInRange = (date, start, end) => {
    return date >= start && date <= end;
  };

  // Render content for each day tile in the calendar
  const renderTileContent = ({ date, view }) => {
    // Get all events that occur on the current date
    const dayEvents = events.filter((event) =>
      isDateInRange(date, event.start, event.end)
    );

    // Render all events for the specific date
    return dayEvents.length > 0 && view === "month" ? (
      <div className={classes.eventList}>
        {dayEvents.map((event, index) => (
          <div key={index} className={classes.event}>
            <span>{event.title}</span>
          </div>
        ))}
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

  // Calculate statistics for the dashboard
  const totalEvents = events.length;
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const eventsThisMonth = events.filter(event => 
    event.start.getMonth() === currentMonth && event.start.getFullYear() === currentYear
  ).length;
  const upcomingEvents = events.filter(event => event.start > new Date()).length;

  return (
    <div className={classes.main}>
      <div className="container">
        <Heading title={t("SCRF Calendar")} subTitle={t("Saudi Camel Racing Federation - All Competitions & Events")} />
        
        {/* Statistics Section */}
        <div className={classes.statsSection} data-aos="fade-up" data-aos-duration={dataAosDuration}>
          <div className={classes.statCard}>
            <div className={classes.statNumber}>{totalEvents}</div>
            <div className={classes.statLabel}>{t("Total Events")}</div>
          </div>
          <div className={classes.statCard}>
            <div className={classes.statNumber}>{eventsThisMonth}</div>
            <div className={classes.statLabel}>{t("This Month")}</div>
          </div>
          <div className={classes.statCard}>
            <div className={classes.statNumber}>{upcomingEvents}</div>
            <div className={classes.statLabel}>{t("Upcoming")}</div>
          </div>
        </div>

        <div className={classes.container}>
          <div className={classes.dotsHolder}>
            <img className={`${classes.dots} ${classes.dotsUp}`} src={dots} />
            <img className={`${classes.dots} ${classes.dotsDown}`} src={dots} />
          </div>
          
          <div className={classes.calendarWrapper} data-aos="fade-up" data-aos-duration={dataAosDuration}>
            <Calendar
              onChange={onDateChange}
              value={date}
              tileContent={renderTileContent}
              formatShortWeekday={(locale, date) => localeDayNames[date.getDay()]}
              calendarType="islamic"
              tileClassName={classes.title}
              showNeighboringMonth={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calender;