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
  const [allImagesLoaded, setAllImagesLoaded] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    // Preload all images
    let loadedImages = 0;
    items.forEach((item) => {
      const img = new Image();
      img.onload = () => {
        loadedImages++;
        setLoadedCount(loadedImages);
        if (loadedImages === items.length) {
          setAllImagesLoaded(true);
        }
      };
      img.src = item.image;
    });
  }, []);

  if (!allImagesLoaded) {
    return (
      <div style={{ 
        height: '60vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #038739 0%, #66df98 100%)',
        color: 'white'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '18px', marginBottom: '10px' }}>Loading Images...</div>
          <div style={{ 
            width: '200px', 
            height: '4px', 
            background: 'rgba(255,255,255,0.3)', 
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <div style={{ 
              width: `${(loadedCount / items.length) * 100}%`, 
              height: '100%', 
              background: 'white',
              transition: 'width 0.3s ease'
            }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Carousel
      animation="slide"
      indicators={true}
      duration={3000}
      navButtonsAlwaysVisible
      autoPlay={true}
      swipe={true}
      interval={5000}
      indicatorIconButtonProps={{
        style: {
          padding: '6px',
          color: 'rgba(255, 255, 255, 0.5)',
          margin: '0 3px'
        }
      }}
      activeIndicatorIconButtonProps={{
        style: {
          color: '#038739'
        }
      }}
      indicatorContainerProps={{
        style: {
          marginTop: '20px',
          textAlign: 'center'
        }
      }}
      navButtonsProps={{
        style: {
          backgroundColor: 'rgba(3, 135, 57, 0.8)',
          color: 'white',
          borderRadius: '50%',
          height: '50px',
          width: '50px',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease',
        },
      }}
      navButtonsWrapperProps={{
        style: {
          top: "calc(50% - 25px)",
          height: '50px',
        },
      }}
      NextIcon={<ArrowForwardIos style={{ fontSize: 24 }} />}
      PrevIcon={<ArrowBackIos style={{ fontSize: 24 }} />}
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
