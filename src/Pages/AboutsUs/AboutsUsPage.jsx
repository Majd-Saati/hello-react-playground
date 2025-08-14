import React, { useEffect } from "react";
import Layout from "../../Layout/MainLayout";
import { Box, Divider, Grid } from "@mui/material";
import styles from "./AboutsUsPage.module.css";
import Heading from "../../components/Heading/Heading";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import Section from "./Section";
import Member from "./Member";
import m1 from "../../assets/images/أعضاء مجلس الادارة/m1.jpg";
import m2 from "../../assets/images/أعضاء مجلس الادارة/m2.jpg";
import m3 from "../../assets/images/أعضاء مجلس الادارة/m3.jpg";
import m4 from "../../assets/images/أعضاء مجلس الادارة/m4.jpg";
import m5 from "../../assets/images/أعضاء مجلس الادارة/m5.jpg";
import m6 from "../../assets/images/أعضاء مجلس الادارة/m6.jpg";
import m7 from "../../assets/images/أعضاء مجلس الادارة/m7.jpg";
import m8 from "../../assets/images/أعضاء مجلس الادارة/m8.jpg";
import m9 from "../../assets/images/أعضاء مجلس الادارة/m9.jpg";
import m10 from "../../assets/images/أعضاء مجلس الادارة/m10.jpg";
import m11 from "../../assets/images/أعضاء مجلس الادارة/m11.jpg";
import m12 from "../../assets/images/أعضاء مجلس الادارة/m12.jpg";
import m13 from "../../assets/images/أعضاء مجلس الادارة/m13.jpg";

import a1 from "../../assets/images/a1.webp";
import a2 from "../../assets/images/a2.webp";
import a3 from "../../assets/images/a3.webp";
const AboutsUsPage = () => {
  const { t, i18n } = useTranslation();
  const info = useSelector((state) => state.dataSlice.info);
  const getValue = (item) =>
    i18n.language === "ar" ? item.value_bl : item.value;
  const infoArray = Object.values(info);
  const sections = infoArray
    ?.filter(
      (item) =>
        item?.title?.toLowerCase() === "goal" ||
        item?.title?.toLowerCase() === "vision" ||
        item?.title?.toLowerCase() === "who are we"
    )
    .map((item) => {
      let icon;
      let img;
      switch (item.title.toLowerCase()) {
        case "who are we":
          icon = PeopleOutlineIcon;
          img = a1;
          break;
        case "vision":
          img = a2;
          icon = AdsClickIcon;
          break;
        case "goal":
          img = a3;
          icon = MailOutlineIcon;
          break;
        default:
          icon = PeopleOutlineIcon;
          break;
      }

      return {
        icon,
        name: i18n.language === "ar" ? item.name_bl : item.name,
        text: getValue(item),
        img: img,
      };
    });

  // Dummy members array
  const members = [
    {
      name: "صاحب السمو الأمير فهد بن جلوي بن عبد العزيز بن مساعد",
      imgSrc: m1,
      position: "رئيس مجلس الإدارة",
    },
    {
      name: "الأستاذ محمد بن حماد البلوي",
      imgSrc: m2,
      position: "نائب رئيس مجلس الإدارة",
    },
    {
      name: "صاحب السمو الأمير سلطان بن سعود بن عبدالله آل سعود ",
      imgSrc: m3,
      position: "عضو مجلس الإدارة ",
    },
    {
      name: "الأستاذ رائد بن عبدالله بن أحمد ",
      imgSrc: m4,
      position: " عضو مجلس الإدارة (جهة حكومية) ",
    },
    {
      name: "الأستاذ محمد بن علي أبو ساق ",
      imgSrc: m5,
      position: " عضو مجلس الإدارة ",
    },

    {
      name: "المهندس أحمد بن صالح الخمشي ",
      imgSrc: m6,
      position: " عضو مجلس الإدارة (جهة حكومية) ",
    },
    {
      name: "الأستاذ عبدالله بن محمد السدحان ",
      imgSrc: m7,
      position: " عضو مجلس الإدارة (جهة حكومية) ",
    },
    {
      name: "الأستاذ عبدالله بن محمد الراجحي ",
      imgSrc: m8,
      position: " عضو مجلس الإدارة ",
    },
    {
      name: "الأستاذ إبراهيم بن عبدالله المهيدب  ",
      imgSrc: m9,
      position: " عضو مجلس الإدارة ",
    },
    {
      name: "الأستاذ عايض بن رفعان القحطاني ",
      imgSrc: m10,
      position: " عضو مجلس الإدارة ",
    },
    {
      name: "الأستاذ حمد بن عوضه بن لبدان المري ",
      imgSrc: m11,
      position: " عضو مجلس الإدارة ",
    },
    {
      name: "الأستاذ محمد بن ناصر المكيرش ",
      imgSrc: m12,
      position: " عضو مجلس الإدارة ",
    },
    {
      name: "الأستاذة ابتسام بنت عبدالعزيز الوهيبي ",
      imgSrc: m13,
      position: " عضو مجلس الإدارة ",
    },
  ];
  useEffect(() => {
    window.scroll(0, 0)
  }, [])
  return (
    <Layout>
      <Box className={styles.main}>
        <Heading
          title={t("Our Vision and Values")}
          subTitle={t("Guiding principles that shape our future")}
        />
        <div className="container">
          <Box className={styles.sectionsContainer}>
            {sections?.map((section, index) => (
              <div key={index} className={styles.sectionWrapper}>
                <Section
                  icon={section.icon}
                  name={section.name}
                  text={section.text}
                  img={section.img}
                />
              </div>
            ))}
          </Box>
          <Divider />
          <Box className={styles.main} my={2}>
            <Heading
              title={t("Our Creative Minds")}
              subTitle={t("The faces behind our operations")}
            />
            <Grid
              my={4}
              container
              spacing={3}
              className={styles.membersContainer}
            >
              {members.map((member, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Member
                    name={member.name}
                    position={member.position}
                    imgSrc={member.imgSrc}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </div>
      </Box>
    </Layout>
  );
};

export default AboutsUsPage;
