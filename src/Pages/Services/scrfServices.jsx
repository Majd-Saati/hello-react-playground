/* eslint-disable react/prop-types */
import { useTranslation } from "react-i18next";
import Heading from "../../components/Heading/Heading";
import styles from "./scrfServices.module.css";
import { useState } from "react";
import PropTypes from "prop-types";
import InfoDialog from "../../components/Dialog/Dialog";
import { dataAosDuration } from "../../util/util";
import { Button } from "@mui/material";
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';

const ScrfServices = ({ services }) => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [serviceInfo, setServiceInfo] = useState({});
  const [showAll, setShowAll] = useState(false); // State to toggle display

  const transformedServices = services?.map((service) => {
    if (i18n.language === "en") {
      return {
        id: service.id,
        description: service.description,
        icon: service.icon_link,
        title: service.name,
        is_enabled: service.is_enabled,
        value: service.value,
      };
    } else {
      return {
        id: service.id,
        value: service.value,
        title: service.name_bl,
        is_enabled: service.is_enabled,
        icon: service.icon_link,
        description: service.description_bl,
      };
    }
  });

  const getIconClassFromUrl = (url) => {
    if (!url) return "fas fa-question-circle"; // Default icon if URL is invalid

    try {
      const urlObj = new URL(url);
      const iconName = urlObj.pathname.split("/").pop(); // Extract icon name
      const style = urlObj.searchParams.get("s") || "solid"; // Extract style

      let styleClass;
      switch (style) {
        case "solid":
          styleClass = "fas"; // For solid style
          break;
        case "regular":
          styleClass = "far"; // For regular style
          break;
        case "light":
          styleClass = "fal"; // For light style
          break;
        case "duotone":
          styleClass = "fad"; // For duotone style
          break;
        case "brands":
          styleClass = "fab"; // For brand icons
          break;
        default:
          styleClass = "fas"; // Default to solid
      }

      return `${styleClass} fa-${iconName}`;
    } catch (e) {
      console.error(`Invalid URL: ${url}`, e);
      return "fas fa-question-circle"; // Default icon if URL parsing fails
    }
  };

  const ServiceIcon = ({ iconUrl }) => {
    const iconClass = getIconClassFromUrl(iconUrl);
    return <i className={iconClass}></i>;
  };

  // Handle toggling
  const handleToggle = () => {
    setShowAll(!showAll);
  };

  return (
    <div className={styles.services} id="services">
      <div className="container">
        <Heading
          title={t("Services")}
          subTitle={t("Tailored Solutions for Your Needs")}
        />
        <div className={styles.container}>
          {transformedServices
            ?.slice(0, showAll ? undefined : 4)
            .map((service, index) => (
              <div
                className={`${styles.box} `}
                key={index}
                data-aos="zoom-in-up"
                data-aos-duration={dataAosDuration}
              >
                <h3>{service.title}</h3>
                <ServiceIcon iconUrl={service?.icon} />
                <div className={styles.info}>
                  <a
                    onClick={() => {
                      setOpen(true);
                      setServiceInfo(service);
                    }}
                  >
                    {t("Details")}
                  </a>
                </div>
                {service.is_enabled === "N" && (
                  <div className={styles.overlay}>
                    {t("This Service is not available now")}
                  </div>
                )}
              </div>
            ))}
        </div>
        <Button
          data-aos="zoom-in-up"
          data-aos-duration={dataAosDuration}
          style={{
            background: "var(--main-color)",
            color: "#fff",
            margin: "2em auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5em", // Space between icon and text
          }}
          onClick={handleToggle}
        >
          {showAll ? (
            <>
              <FaArrowUp />
              {t("Show Less")}
            </>
          ) : (
            <>
              <FaArrowDown />
              {t("Show All")}
            </>
          )}
        </Button>
      </div>
      <InfoDialog setOpen={setOpen} open={open} serviceInfo={serviceInfo} />
    </div>
  );
};

ScrfServices.propTypes = {
  services: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      description: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      is_enabled: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
      description_bl: PropTypes.string,
      name_bl: PropTypes.string,
    })
  ).isRequired,
};

export default ScrfServices;
