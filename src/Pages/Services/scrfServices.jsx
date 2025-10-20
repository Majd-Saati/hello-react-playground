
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
  const [showAll, setShowAll] = useState(false);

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
    if (!url) {
      return "fas fa-question-circle";
    }

    // If it's already a Font Awesome class string (e.g., "fas fa-home")
    if (url.includes('fa-') && (url.includes('fas') || url.includes('far') || url.includes('fab'))) {
      return url;
    }

    try {
      // Try to parse as URL
      const urlObj = new URL(url);
      const pathname = urlObj.pathname;

      // Extract icon name from various URL formats
      let iconName = pathname.split("/").pop() || pathname.split("/").filter(Boolean).pop();

      // Remove file extensions if any
      iconName = iconName.replace(/\.(svg|png|jpg|jpeg)$/i, '');

      // Get style parameter or default to solid
      const style = urlObj.searchParams.get("s") || urlObj.searchParams.get("style") || "solid";

      let styleClass;
      switch (style.toLowerCase()) {
        case "solid":
        case "s":
          styleClass = "fas";
          break;
        case "regular":
        case "r":
          styleClass = "far";
          break;
        case "light":
        case "l":
          styleClass = "fal";
          break;
        case "duotone":
        case "d":
          styleClass = "fad";
          break;
        case "brands":
        case "b":
          styleClass = "fab";
          break;
        default:
          styleClass = "fas";
      }

      return `${styleClass} fa-${iconName}`;
    } catch (e) {
      // If URL parsing fails, treat it as a direct icon name
      const cleaned = url.trim();

      // Check if it's just an icon name (e.g., "home", "user")
      if (!cleaned.includes('/') && !cleaned.includes('.')) {
        return `fas fa-${cleaned}`;
      }

      return "fas fa-question-circle";
    }
  };

  const ServiceIcon = ({ iconUrl }) => {
    console.log('iconUrl', iconUrl);

    const iconClass = getIconClassFromUrl(iconUrl);
    console.log('iconClass', iconClass);

    return <i className={iconClass}></i>;
  };

  const handleToggle = () => {
    setShowAll(!showAll);
  };

  return (
    <div className={styles.services} id="services">
      <div className="container">
        <Heading
          title={t("Services")}
          subTitle={t("services_desc")}
        />
        <div className={styles.container}>
          {transformedServices
            ?.slice(0, showAll ? undefined : 6)
            .map((service, index) => (
              <div
                className={`${styles.box} ${styles.enhancedCard}`}
                key={index}
                data-aos="zoom-in-up"
                data-aos-duration={dataAosDuration}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.iconWrapper}>
                    <ServiceIcon iconUrl={service?.icon} />
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDescription}>
                    {service.description?.length > 100
                      ? `${service.description.substring(0, 100)}...`
                      : service.description}
                  </p>
                </div>
                <div className={`${styles.info} ${styles.enhancedInfo}`}>
                  <a
                    onClick={() => {
                      setOpen(true);
                      setServiceInfo(service);
                    }}
                    className={styles.detailsLink}
                  >
                    {t("Details")}
                  </a>
                </div>
                {service.is_enabled === "N" && (
                  <div className={styles.overlay}>
                    <div className={styles.overlayContent}>
                      <i className="fas fa-clock"></i>
                      <p>{t("This Service is not available now")}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>
        <div className={styles.buttonContainer}>
          <Button
            data-aos="zoom-in-up"
            data-aos-duration={dataAosDuration}
            className={styles.toggleButton}
            onClick={handleToggle}
          >
            {showAll ? (
              <>
                <FaArrowUp />
                <span>{t("Show Less")}</span>
              </>
            ) : (
              <>
                <FaArrowDown />
                <span>{t("Show All")}</span>
              </>
            )}
          </Button>
        </div>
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
