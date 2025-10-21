/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from "react";
import Carousel from "react-material-ui-carousel";
import { Box } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import "./ImageCarousel.css";
import s1 from "../../assets/images/slider/s1.webp";
import s2 from "../../assets/images/slider/s2.webp";
import s3 from "../../assets/images/slider/s3.webp";
import s4 from "../../assets/images/slider/s4.webp";
import s5 from "../../assets/images/slider/s5.webp";
import { Link, useNavigate } from "react-router-dom";

const items = [
  {
    image: s1,
    title: "Saudi Camel Racing Excellence",
    titleAr: "التميز في سباقات الهجن السعودية",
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
  {
    image: s4,
    title: "Professional Racing",
    titleAr: "السباقات الاحترافية",
    subtitle: "Speed, Precision, Passion",
    subtitleAr: "السرعة والدقة والشغف"
  },
  {
    image: s5,
    title: "Cultural Legacy",
    titleAr: "الإرث الثقافي",
    subtitle: "Building Tomorrow's Traditions",
    subtitleAr: "نبني تقاليد الغد"
  },
];

function ImgCarousel({ sliderimgs }) {
  const [firstImageLoaded, setFirstImageLoaded] = useState(false);

  useEffect(() => {
    // Only preload the first image for instant display
    const firstImg = new Image();
    firstImg.onload = () => setFirstImageLoaded(true);
    firstImg.src = items[0].image;
  }, []);

  if (!firstImageLoaded) {
    return (
      <div style={{
        height: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #038739 0%, #66df98 100%)',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid rgba(255,255,255,0.3)',
          borderTop: '3px solid white',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
      </div>
    );
  }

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
          color: '#038739'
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
          backgroundColor: 'rgba(3, 135, 57, 0.85)',
          color: 'white',
          borderRadius: '50%',
          height: '50px',
          width: '50px',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3), 0 0 15px rgba(3, 135, 57, 0.5)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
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
      {items.map((item, i) => (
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
          alt={props.item.title || "Saudi Camel Federation Slider"}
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
