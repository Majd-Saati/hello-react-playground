/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from "react";
import Carousel from "react-material-ui-carousel";
import { Box } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import "./ImageCarousel.css";
import s1 from "../../assets/images/slider/s1.webp";
import s2 from "../../assets/images/slider/s2.webp";
import s3 from "../../assets/images/slider/s3.webp";

import { Link, useNavigate } from "react-router-dom";

export const heroSliderItems = [
  {
    image: s1,
    title: "World Camelids Sport",
    titleAr: "World Camelids Sport",
    subtitle: "Preserving Heritage, Embracing Excellence",
    subtitleAr: "حفظ التراث، احتضان التميز"
  },
  {
    image: s2,
    title: "Heritage & Tradition",
    titleAr: "التراث والتقاليد",
    subtitle: "Celebrating Our Cultural Legacy",
    subtitleAr: "الاحتفاء بإرثنا الثقافي"
  },
  {
    image: s3,
    title: "Championship Events",
    titleAr: "فعاليات البطولة",
    subtitle: "Where Champions Are Made",
    subtitleAr: "حيث يُصنع الأبطال"
  },
];

/** Preload hero images so the page loader can wait once. */
export const preloadHeroImages = () =>
  Promise.all(
    heroSliderItems.map(
      (item) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = resolve;
          img.src = item.image;
        })
    )
  );

function ImgCarousel({ sliderimgs }) {
  return (
    <Carousel
      animation="slide"
      indicators={false}
      duration={800}
      navButtonsAlwaysVisible
      autoPlay={true}
      swipe={true}
      interval={6000}
      indicatorIconButtonProps={{
        style: {
          padding: '4px',
          color: 'rgba(255, 255, 255, 0.6)',
          margin: '0 2px'
        }
      }}
      activeIndicatorIconButtonProps={{
        style: {
          color: '#C58F39'
        }
      }}
      indicatorContainerProps={{
        style: {
          marginTop: '15px',
          textAlign: 'center'
        }
      }}
      navButtonsProps={{
        style: {
          backgroundColor: 'rgba(197, 143, 57, 0.85)',
          color: 'white',
          borderRadius: '50%',
          height: '50px',
          width: '50px',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          transition: 'background-color 0.25s ease',
        },
      }}
      navButtonsWrapperProps={{
        style: {
          top: "calc(50% - 25px)",
          height: '50px',
        },
      }}
      NextIcon={<ArrowForwardIos style={{ fontSize: 22, fontWeight: 'bold' }} />}
      PrevIcon={<ArrowBackIos style={{ fontSize: 22, fontWeight: 'bold' }} />}
    >
      {heroSliderItems.map((item, i) => (
        <Item key={i} item={item} />
      ))}
    </Carousel>
  );
}

function Item(props) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const navigate = useNavigate()

  return (
    <Box className="carousel-item-wrapper">
      <div className="image-container">
        <img
          src={props.item.image}
          alt={props.item.title || "World Camelids Sport"}
          className="img-carousel"
        />
        <div className="carousel-gradient-overlay"></div>
        <div className="carousel-content">
          <h1 className="carousel-title animate-slide-up">
            {isRTL ? props.item.titleAr : props.item.title}
          </h1>
          <p className="carousel-subtitle animate-slide-up-delay">
            {isRTL ? props.item.subtitleAr : props.item.subtitle}
          </p>
          <div className="carousel-buttons animate-fade-in">
            <Link to="/races/programme" className="carousel-cta-primary">
              {t("Explore Races")}
            </Link>
            <Link to="/about-us" className="carousel-cta-secondary">
              {t("Learn More")}
            </Link>
          </div>
        </div>
      </div>
    </Box>
  );
}

export default ImgCarousel;
