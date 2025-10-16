import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Target, Eye, Users, Crown, Award, Calendar, MapPin, Trophy, Star, Shield } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import EnhancedSection from "./EnhancedSection/EnhancedSection";
import EnhancedMember from "./EnhancedMember/EnhancedMember";
import PartnersSlider from "../../components/Partners/PartnersSlider";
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
  const { statistics } = useSelector((s) => s.dataSlice)
  const { t, i18n } = useTranslation();
  const info = useSelector((state) => state.dataSlice.info);
  const [activeSection, setActiveSection] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const mk = (number, label, icon, plus = true) =>
    ({ number, label, icon, plus });
  const stats = (i18n.language === "ar"
    ? [
      mk(45, "ميدان لسباقات الهجن", MapPin),
      mk(10, "سباقات للهجن تقام كل موسم", Calendar),
      mk(4, "أرقام قياسية في موسوعة غينيس", Trophy), // or Medal
      mk(100000, "مطية مشاركة", Users /* or Users */),
      mk(250, "جوائز مالية موسمية", Coins),
    ]
    : [
      mk(45, "Camel racing fields", MapPin),
      mk(10, "Camel races held each season", Calendar),
      mk(4, "Guinness World Records", Trophy), // or Medal
      mk(100000, "Participating camels", Users /* or Users */),
      mk(250, "Seasonal cash prizes", Coins),
    ]);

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
        <motion.div
          ref={heroRef}
          className="about-hero"
          style={{ y, opacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-background">
            <div className="hero-pattern"></div>
            <div className="floating-elements">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`floating-element element-${i + 1}`}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
                  }}
                />
              ))}
              <motion.div
                className="floating-icon floating-icon-1"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Trophy size={32} />
              </motion.div>
              <motion.div
                className="floating-icon floating-icon-2"
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <Star size={28} />
              </motion.div>
              <motion.div
                className="floating-icon floating-icon-3"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, -15, 15, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              >
                <Shield size={30} />
              </motion.div>
            </div>
          </div>
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Crown size={80} className="hero-icon" />
              </motion.div>
              <h1 className="hero-title">{t("about_us_title")}</h1>
              <p className="hero-subtitle">
                {t("Dedicated to excellence, guided by tradition, and committed to the future of our heritage")}
              </p>
            </motion.div>
          </div>
        </motion.div>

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
                    <AnimatedCounter number={stat.number} />
                    {stat.number > 1000 ? "+" : ""}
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
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true, margin: "-100px" }}
                className="section-wrapper"
                onViewportEnter={() => setActiveSection(index)}
              >
                <EnhancedSection
                  icon={section.icon}
                  name={section.name}
                  text={section.text}
                  img={section.img}
                  color={section.color}
                  imageFirst={section.imageFirst}
                  isActive={activeSection === index}
                  subtitle={section.subtitle}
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
              <h2 className="section-title">{t("members_title")}</h2>
              <p className="section-subtitle">
                {t("members_subtitle")}
              </p>
            </motion.div>

            <div className="members-grid">
              <AnimatePresence>
                {members.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, rotateX: -90 }}
                    whileInView={{ opacity: 1, rotateX: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.05,
                      type: "spring",
                      stiffness: 100
                    }}
                    viewport={{ once: true, margin: "-50px" }}
                    whileHover={{
                      scale: 1.02,
                      transition: { duration: 0.2 }
                    }}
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
              </AnimatePresence>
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