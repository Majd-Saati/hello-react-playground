/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useTranslation } from "react-i18next";
import Heading from "../../components/Heading/Heading";
import aimImg from "../../assets/images/about/aim.webp";
import targetImg from "../../assets/images/about/target.webp";
import about from "../../assets/images/about/aboutUs.webp";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import Section from "./Section.";
import { dataAosDuration, applyBrandName } from "../../util/util";
import classes from "./AboutUs.module.css";
import { useMediaQuery, useTheme } from "@material-ui/core";

const AboutUs = ({ info }) => {

  const { t, i18n } = useTranslation();
  const theme = useTheme();

  const isXsSmallScreen = useMediaQuery(theme.breakpoints.down("xs")); // Check if screen size is xs or sm

  // Function to get the translated value based on the current language
  const getValue = (item) =>
    applyBrandName(i18n.language === "ar" ? item.value_bl : item.value);
  // Filter and map the necessary sections
  const sections = info?.items
    .filter(
      (item) =>
        item?.title?.toLowerCase() === "goal" ||
        item?.title?.toLowerCase() === "vision" ||
        item?.title?.toLowerCase() === "who are we"
    )
    .map((item) => {
      let icon, imgSrc, imageFirst;
      switch (item.title.toLowerCase()) {
        case "who are we":
          icon = PeopleOutlineIcon;
          imgSrc = about;
          imageFirst = true;
          break;
        case "vision":
          icon = AdsClickIcon;
          imgSrc = targetImg;
          imageFirst = !isXsSmallScreen ? false : true;
          break;
        case "goal":
          icon = MailOutlineIcon;
          imgSrc = aimImg;
          imageFirst = true;
          break;
        default:
          icon = PeopleOutlineIcon; // Fallback icon
          imgSrc = null;
          imageFirst = true;
          break;
      }

      return {
        icon,
        title: i18n.language === "ar" ? item.title_bl : item.title,
        text: getValue(item),
        imgSrc,
        imageFirst,
      };
    });

  return (
    <div className={classes.main}>
      <div className="container">
        <Heading
          title={t("about_us_title")}
          subTitle={t("about_us_desc")}
        />
        {sections?.map((section, index) => (
          <div
            key={index}
            data-aos={index % 2 === 0 ? "fade-up" : "fade-down"}
            data-aos-duration={dataAosDuration}
          >
            <Section
              icon={section.icon}
              title={section.title}
              text={section.text}
              imgSrc={section.imgSrc}
              imageFirst={section.imageFirst}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
