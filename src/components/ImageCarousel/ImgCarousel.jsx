/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useState } from "react";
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
  { image: s1 },
  { image: s2 },
  { image: s3 },
  { image: s4 },
  { image: s5 },
];

function ImgCarousel({ sliderimgs }) {
  const [firstImgLoaded, setFirstImgLoaded] = useState(false);

  return (
    <>
      <img
        src={s1}
        onLoad={() => setFirstImgLoaded(true)}
        style={{ display: "none" }}
        alt="First slide"
      />
      {firstImgLoaded && (
        <Carousel
          animation="slide"
          indicators={false}
          duration={2500}
          navButtonsAlwaysVisible
          autoPlay={false}
          swipe={true}
          navButtonsProps={{
            style: {
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              borderRadius: 50,
              height: 30,
              width: 30,
            },
          }}
          navButtonsWrapperProps={{
            style: {
              top: "calc(50% - 24px)",
              height: 48,
            },
          }}
          NextIcon={<ArrowForwardIos style={{ fontSize: 20, color: "#000" }} />}
          PrevIcon={<ArrowBackIos style={{ fontSize: 20, color: "#000" }} />}
        >
          {items.map((item, i) => (
            <Item key={i} item={item} />
          ))}
        </Carousel>
      )}
    </>
  );
}

function Item(props) {
  return (
    <Box style={{ textAlign: "center", position: "relative" }}>
      <div className="image-container">
        <img
          src={props.item.image}
          alt={props.item.name}
          style={{ maxWidth: "100%" }}
          className="img-carousel"
        />
      </div>
    </Box>
  );
}

export default ImgCarousel;
