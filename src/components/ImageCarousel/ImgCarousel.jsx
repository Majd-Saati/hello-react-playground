/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useState, useEffect } from "react";
import Carousel from "react-material-ui-carousel";
import { Box } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import "./ImageCarousel.css";
import s1 from "../../assets/images/slider/s1.webp";
import s2 from "../../assets/images/slider/s2.webp";
import s3 from "../../assets/images/slider/s3.webp";
import s4 from "../../assets/images/slider/s4.webp";
import s5 from "../../assets/images/slider/s5.webp";

const items = [
  { image: s1, title: "Saudi Camel Racing Excellence" },
  { image: s2, title: "Heritage & Tradition" },
  { image: s3, title: "Championship Events" },
  { image: s4, title: "Professional Racing" },
  { image: s5, title: "Cultural Legacy" },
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
      interval={4000}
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
          backgroundColor: 'rgba(3, 135, 57, 0.9)',
          color: 'white',
          borderRadius: '50%',
          height: '45px',
          width: '45px',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(5px)',
          transition: 'all 0.2s ease',
        },
      }}
      navButtonsWrapperProps={{
        style: {
          top: "calc(50% - 22px)",
          height: '45px',
        },
      }}
      NextIcon={<ArrowForwardIos style={{ fontSize: 20 }} />}
      PrevIcon={<ArrowBackIos style={{ fontSize: 20 }} />}
    >
      {items.map((item, i) => (
        <Item key={i} item={item} />
      ))}
    </Carousel>
  );
}

function Item(props) {
  return (
    <Box style={{ textAlign: "center", position: "relative" }}>
      <div className="image-container">
        <img
          src={props.item.image}
          alt={props.item.title || "Saudi Camel Federation Slider"}
          style={{ maxWidth: "100%" }}
          className="img-carousel"
        />
      </div>
    </Box>
  );
}

export default ImgCarousel;
