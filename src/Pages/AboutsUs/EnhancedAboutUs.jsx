import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Target, Eye, Users, Crown } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import EnhancedSection from "./EnhancedSection/EnhancedSection";
import EnhancedMember from "./EnhancedMember/EnhancedMember";
import "./EnhancedAboutUs.css";

// Import member images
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

// Import section images
import a1 from "../../assets/images/a1.webp";
import a2 from "../../assets/images/a2.webp";
import a3 from "../../assets/images/a3.webp";

const EnhancedAboutUs = () => {
  const { t, i18n } = useTranslation();
  const info = useSelector((state) => state.dataSlice.info);

  const getValue = (item) => i18n.language === "ar" ? item.value_bl : item.value;
  const infoArray = Object.values(info);
  
  const sections = infoArray
    ?.filter(
      (item) =>
        item?.title?.toLowerCase() === "goal" ||
        item?.title?.toLowerCase() === "vision" ||
        item?.title?.toLowerCase() === "who are we"
    )
    .map((item, index) => {
      let icon, img, color;
      switch (item.title.toLowerCase()) {
        case "who are we":
          icon = Users;
          img = a1;
          color = "blue";
          break;
        case "vision":
          icon = Eye;
          img = a2;
          color = "purple";
          break;
        case "goal":
          icon = Target;
          img = a3;
          color = "green";
          break;
        default:
          icon = Users;
          img = a1;
          color = "blue";
          break;
      }

      return {
        icon,
        name: i18n.language === "ar" ? item.name_bl : item.name,
        text: getValue(item),
        img: img,
        color,
        imageFirst: index % 2 === 0,
      };
    });

  const members = [
    {
      name: "صاحب السمو الأمير فهد بن جلوي بن عبد العزيز بن مساعد",
      imgSrc: m1,
      position: "رئيس مجلس الإدارة",
      isChairman: true,
    },
    {
      name: "الأستاذ محمد بن حماد البلوي",
      imgSrc: m2,
      position: "نائب رئيس مجلس الإدارة",
      isViceChairman: true,
    },
    {
      name: "صاحب السمو الأمير سلطان بن سعود بن عبدالله آل سعود",
      imgSrc: m3,
      position: "عضو مجلس الإدارة",
    },
    {
      name: "الأستاذ رائد بن عبدالله بن أحمد",
      imgSrc: m4,
      position: "عضو مجلس الإدارة (جهة حكومية)",
    },
    {
      name: "الأستاذ محمد بن علي أبو ساق",
      imgSrc: m5,
      position: "عضو مجلس الإدارة",
    },
    {
      name: "المهندس أحمد بن صالح الخمشي",
      imgSrc: m6,
      position: "عضو مجلس الإدارة (جهة حكومية)",
    },
    {
      name: "الأستاذ عبدالله بن محمد السدحان",
      imgSrc: m7,
      position: "عضو مجلس الإدارة (جهة حكومية)",
    },
    {
      name: "الأستاذ عبدالله بن محمد الراجحي",
      imgSrc: m8,
      position: "عضو مجلس الإدارة",
    },
    {
      name: "الأستاذ إبراهيم بن عبدالله المهيدب",
      imgSrc: m9,
      position: "عضو مجلس الإدارة",
    },
    {
      name: "الأستاذ عايض بن رفعان القحطاني",
      imgSrc: m10,
      position: "عضو مجلس الإدارة",
    },
    {
      name: "الأستاذ حمد بن عوضه بن لبدان المري",
      imgSrc: m11,
      position: "عضو مجلس الإدارة",
    },
    {
      name: "الأستاذ محمد بن ناصر المكيرش",
      imgSrc: m12,
      position: "عضو مجلس الإدارة",
    },
    {
      name: "الأستاذة ابتسام بنت عبدالعزيز الوهيبي",
      imgSrc: m13,
      position: "عضو مجلس الإدارة",
    },
  ];

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <Layout>
      <div className="enhanced-about-us">
        {/* Hero Section */}
        <motion.div 
          className="about-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-background">
            <div className="hero-pattern"></div>
          </div>
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Crown size={48} className="hero-icon" />
              <h1 className="hero-title">{t("About Our Organization")}</h1>
              <p className="hero-subtitle">
                {t("Dedicated to excellence, guided by tradition, and committed to the future of our heritage")}
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="container">
          {/* Vision & Mission Section */}
          <section className="vision-section">
            {sections?.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
                className="section-wrapper"
              >
                <EnhancedSection
                  icon={section.icon}
                  name={section.name}
                  text={section.text}
                  img={section.img}
                  color={section.color}
                  imageFirst={section.imageFirst}
                />
              </motion.div>
            ))}
          </section>

          {/* Board Members Section */}
          <section className="members-section">
            <motion.div 
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <h2 className="section-title">{t("Board of Directors")}</h2>
              <p className="section-subtitle">
                {t("Meet the distinguished leaders who guide our organization towards excellence")}
              </p>
            </motion.div>

            <div className="members-grid">
              {members.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                >
                  <EnhancedMember
                    name={member.name}
                    position={member.position}
                    imgSrc={member.imgSrc}
                    isChairman={member.isChairman}
                    isViceChairman={member.isViceChairman}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedAboutUs;