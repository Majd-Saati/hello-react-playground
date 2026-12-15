import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Target, Eye, Users, Crown, Calendar, MapPin, Trophy } from "lucide-react";
import { Map, Flag,  PawPrint, Banknote } from "lucide-react";

import Layout from "../../Layout/MainLayout";
import EnhancedSection from "./EnhancedSection/EnhancedSection";
import EnhancedMember from "./EnhancedMember/EnhancedMember";
import PartnersSlider from "../../components/Partners/PartnersSlider";
import { applyBrandName } from "../../util/util";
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
import { Coins } from "lucide-react";

const EnhancedAboutUs = () => {
  const { t, i18n } = useTranslation();
  const info = useSelector((state) => state.dataSlice.info);
  const mk = (number, label, icon, suffix = "") =>
    ({ number, label, icon, suffix });
  const stats = (i18n.language === "ar"
    ? [
      mk(45, "ميدان لسباقات الهجن", Map),
      mk(10, "سباقات للهجن تقام كل موسم", Flag),
      mk(4, "أرقام قياسية في موسوعة غينيس", Crown),
      mk(100000, "مطية مشاركة", PawPrint),
      mk(250, "جوائز مالية موسمية", Banknote, "M"),
    ]
    : [
      mk(45, "Camel racing fields", Map),
      mk(10, "Camel races held each season", Flag),
      mk(4, "Guinness World Records", Crown),
      mk(100000, "Participating camels", PawPrint),
      mk(250, "Seasonal cash prizes", Banknote, "M"),
    ]);

  const getValue = (item) =>
    applyBrandName(i18n.language === "ar" ? item.value_bl : item.value);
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

      // Get subtitle based on section type
      let subtitle;
      switch (item.title.toLowerCase()) {
        case "who are we":
          subtitle = i18n.language === "ar" ? "نبذة تعريفية عن اتحادنا" : "Introduction to our federation";
          break;
        case "vision":
          subtitle = i18n.language === "ar" ? "رؤيتنا المستقبلية" : "Our future vision";
          break;
        case "goal":
          subtitle = i18n.language === "ar" ? "أهدافنا الاستراتيجية" : "Our strategic objectives";
          break;
        default:
          subtitle = "";
      }

      return {
        icon,
        name: i18n.language === "ar" ? item.title_bl : item.title,
        text: getValue(item),
        img: img,
        color: "green", // All sections use green color
        imageFirst: index % 2 === 0,
        subtitle,
      };
    });

const members = [
  {
    name: i18n.language === "ar" ? "صاحب السمو الأمير فهد بن جلوي بن عبد العزيز بن مساعد" : "His Highness Prince Fahd bin Jalawi bin Abdulaziz bin Musaed",
    imgSrc: m1,
    position: i18n.language === "ar" ? "رئيس مجلس الإدارة" : "Chairman of the Board of Directors",
    isChairman: true,
  },
  {
    name: i18n.language === "ar" ? "الأستاذ محمد بن حماد البلوي" : "Mr. Mohammed bin Hammad Al-Balawi",
    imgSrc: m2,
    position: i18n.language === "ar" ? "نائب رئيس مجلس الإدارة" : "Vice Chairman of the Board of Directors",
    isViceChairman: true,
  },
  {
    name: i18n.language === "ar" ? "صاحب السمو الأمير سلطان بن سعود بن عبدالله آل سعود" : "His Highness Prince Sultan bin Saud bin Abdullah Al Saud",
    imgSrc: m3,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Member of the Board of Directors",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ رائد بن عبدالله بن أحمد" : "Mr. Raed bin Abdullah bin Ahmed",
    imgSrc: m4,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة (جهة حكومية)" : "Board Member (Government Agency)",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ محمد بن علي أبو ساق" : "Mr. Mohammed bin Ali Abu Saq",
    imgSrc: m5,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Board Member",
  },
  {
    name: i18n.language === "ar" ? "المهندس أحمد بن صالح الخمشي" : "Engineer Ahmed bin Saleh Al-Khamshi",
    imgSrc: m6,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة (جهة حكومية)" : "Board Member (Government Agency)",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ عبدالله بن محمد السدحان" : "Mr. Abdullah bin Mohammed Al-Sadhan",
    imgSrc: m7,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة (جهة حكومية)" : "Board Member (Government Agency)",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ عبدالله بن محمد الراجحي" : "Professor Abdullah bin Mohammed Al Rajhi",
    imgSrc: m8,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Board Member",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ إبراهيم بن عبدالله المهيدب" : "Mr. Ibrahim bin Abdullah Al-Muhaidib",
    imgSrc: m9,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Board Member",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ عايض بن رفعان القحطاني" : "Mr. Ayed bin Rafaan Al-Qahtani",
    imgSrc: m10,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Board Member",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ حمد بن عوضه بن لبدان المري" : "Mr. Hamad bin Awadha bin Labdan Al Marri",
    imgSrc: m11,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Board Member",
  },
  {
    name: i18n.language === "ar" ? "الأستاذ محمد بن ناصر المكيرش" : "Mr. Mohammed bin Nasser Al-Mukairish",
    imgSrc: m12,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Board Member",
  },
  {
    name: i18n.language === "ar" ? "الأستاذة ابتسام بنت عبدالعزيز الوهيبي" : "Ms. Ibtisam bint Abdulaziz Al-Wahaibi",
    imgSrc: m13,
    position: i18n.language === "ar" ? "عضو مجلس الإدارة" : "Board Member",
  },
];


  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  // Animated counter component
  const AnimatedCounter = ({ number, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);
    const isInView = useInView(countRef, { once: true });

    useEffect(() => {
      if (isInView) {
        let startTime;
        const animate = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const progress = (timestamp - startTime) / duration;

          if (progress < 1) {
            setCount(Math.floor(number * progress));
            requestAnimationFrame(animate);
          } else {
            setCount(number);
          }
        };
        requestAnimationFrame(animate);
      }
    }, [isInView, number, duration]);

    return <span ref={countRef}>{count}</span>;
  };

  return (
    <Layout>
      <div className="enhanced-about-us">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="hero-background"></div>
          <div className="hero-content">
            <h1 className="hero-title">{t("about_us_title")}</h1>
            <p className="hero-subtitle">
              {t("about_us_sub_title")}
            </p>
          </div>
        </div>

        {/* Statistics Section */}
        <section className="stats-section">
          <div className="container">
            <motion.div
              className="stats-grid"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.05,
                    rotateY: 10,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
                  }}
                >
                  <div className="stat-icon">
                    <stat.icon size={28} />
                  </div>
                  <div className="stat-number">
                    {stat.suffix === "M" ? "+" : ""}
                    <AnimatedCounter number={stat.number} />
                    {stat.suffix || (stat.number > 1000 ? "+" : "")}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="container">
          {/* Vision & Mission Section */}
          <section className="vision-section">
            {sections?.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <EnhancedSection
                  icon={section.icon}
                  name={section.name}
                  text={section.text}
                  img={section.img}
                  color={section.color}
                  imageFirst={section.imageFirst}
                  subtitle={section.subtitle}
                />
              </motion.div>
            ))}
          </section>

          {/* Board Members Section */}
          <section className="members-section">
            <div className="section-header">
              <h2 className="section-title">{t("members_title")}</h2>
              <p className="section-subtitle">{t("members_subtitle")}</p>
            </div>

            <div className="members-grid">
              {members.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <EnhancedMember
                    name={member.name}
                    position={member.position}
                    imgSrc={member.imgSrc}
                    isChairman={member.isChairman}
                    isViceChairman={member.isViceChairman}
                    index={index}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* Strategic Partners Slider */}
        <PartnersSlider />
      </div>
    </Layout>
  );
};

export default EnhancedAboutUs;