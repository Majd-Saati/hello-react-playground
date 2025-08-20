import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Target, Eye, Users, Crown, Award, Calendar, MapPin } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import { Box, Divider, Grid } from "@mui/material";
import styles from "./AboutsUsPage.module.css";
import Heading from "../../components/Heading/Heading";
import Section from "./Section";
import Member from "./Member";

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

const AboutsUsPage = () => {
  const { t, i18n } = useTranslation();
  const info = useSelector((state) => state.dataSlice.info);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState(0);
  const [statsAnimated, setStatsAnimated] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Statistics data
  const stats = [
    { number: 13, label: t("Board Members"), icon: Users },
    { number: 50, label: t("Years of Excellence"), icon: Award },
    { number: 2023, label: t("Established"), icon: Calendar },
    { number: 100, label: t("Events Organized"), icon: MapPin },
  ];

  // Mouse follower effect - REMOVED
  useEffect(() => {
    window.scroll(0, 0);
  }, []);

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

  // Enhanced Animated counter component - counts only once
  const AnimatedCounter = ({ number, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);
    const isInView = useInView(countRef, { once: true, threshold: 0.5 });

    useEffect(() => {
      if (isInView && !statsAnimated) {
        setStatsAnimated(true);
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
    }, [isInView, number, duration, statsAnimated]);

    return <span ref={countRef}>{count}</span>;
  };

  return (
    <Layout>
      <div className="enhanced-about-us">
        {/* Enhanced Hero Section - No Mouse Follower */}
        <motion.div
          ref={heroRef}
          className="about-hero-enhanced"
          style={{ y, opacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-background-enhanced">
            <div className="hero-pattern-enhanced"></div>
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
            </div>
          </div>
          <div className="hero-content-enhanced">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Crown size={48} className="hero-icon-enhanced" />
              </motion.div>
              <h1 className="hero-title-enhanced">{t("About Our Organization")}</h1>
              <p className="hero-subtitle-enhanced">
                {t("Dedicated to excellence, guided by tradition, and committed to the future of our heritage")}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Statistics Section */}
        <section className="stats-section-enhanced">
          <div className="container">
            <motion.div 
              className="stats-grid-enhanced"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-card-enhanced"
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
                  <div className="stat-icon-enhanced">
                    <stat.icon size={28} />
                  </div>
                  <div className="stat-number-enhanced">
                    <AnimatedCounter number={stat.number} />
                    {stat.number > 1000 ? "+" : ""}
                  </div>
                  <div className="stat-label-enhanced">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="container">
          {/* Vision & Mission Section */}
          <Box className={styles.sectionsContainer}>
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
                className={styles.sectionWrapper}
                onViewportEnter={() => setActiveSection(index)}
              >
                <Section
                  icon={section.icon}
                  name={section.name}
                  text={section.text}
                  img={section.img}
                  enhanced={true}
                />
              </motion.div>
            ))}
          </Box>

          <Divider />
          
          {/* Board Members Section */}
          <Box className={styles.main} my={2}>
            <Heading
              title={t("Board of Directors")}
              subTitle={t("Meet the distinguished leaders who guide our organization towards excellence")}
            />
            
            <Grid my={4} container spacing={3} className={styles.membersContainer}>
              <AnimatePresence>
                {members.map((member, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 120
                      }}
                      viewport={{ once: true, margin: "-50px" }}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 10px 30px rgba(3, 135, 57, 0.2)",
                        transition: { duration: 0.2 }
                      }}
                      className="member-flash-container"
                    >
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ 
                          opacity: [0, 1, 0.8, 1],
                          scale: [0.8, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 0.8,
                          delay: index * 0.1,
                          times: [0, 0.5, 0.7, 1]
                        }}
                        viewport={{ once: true }}
                      >
                        <Member
                          name={member.name}
                          position={member.position}
                          imgSrc={member.imgSrc}
                          enhanced={true}
                        />
                      </motion.div>
                    </motion.div>
                  </Grid>
                ))}
              </AnimatePresence>
            </Grid>
          </Box>
        </div>
      </div>

      <style jsx>{`
        .enhanced-about-us {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          position: relative;
          overflow-x: hidden;
        }

        .mouse-follower {
          display: none;
        }

        .about-hero-enhanced {
          position: relative;
          background: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%);
          color: white;
          padding: 100px 0;
          text-align: center;
          overflow: hidden;
        }

        .hero-background-enhanced {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }

        .hero-pattern-enhanced {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%), 
            linear-gradient(-45deg, rgba(255,255,255,0.1) 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.1) 75%), 
            linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.1) 75%);
          background-size: 60px 60px;
          background-position: 0 0, 0 30px, 30px -30px, -30px 0px;
          animation: patternSlide 20s linear infinite;
        }

        @keyframes patternSlide {
          0% { transform: translateX(0); }
          100% { transform: translateX(60px); }
        }

        .floating-elements {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }

        .floating-element {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
        }

        .element-1 { width: 100px; height: 100px; top: 10%; left: 10%; }
        .element-2 { width: 60px; height: 60px; top: 20%; right: 20%; }
        .element-3 { width: 80px; height: 80px; top: 60%; left: 15%; }
        .element-4 { width: 40px; height: 40px; top: 30%; right: 40%; }
        .element-5 { width: 120px; height: 120px; top: 70%; right: 10%; }
        .element-6 { width: 90px; height: 90px; top: 40%; left: 5%; }

        .hero-content-enhanced {
          position: relative;
          z-index: 2;
          max-width: 800px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .hero-icon-enhanced {
          margin-bottom: 20px;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
        }

        .hero-title-enhanced {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: 700;
          margin-bottom: 1rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .hero-subtitle-enhanced {
          font-size: clamp(1.1rem, 2vw, 1.3rem);
          line-height: 1.6;
          opacity: 0.95;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
        }

        .stats-section-enhanced {
          padding: 80px 0;
          background: linear-gradient(135deg, rgba(3, 135, 57, 0.03) 0%, rgba(102, 223, 152, 0.03) 100%);
          position: relative;
          margin: -60px 0 60px 0;
        }

        .stats-grid-enhanced {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .stat-card-enhanced {
          background: white;
          padding: 2.5rem 2rem;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .stat-card-enhanced::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%);
        }

        .stat-icon-enhanced {
          width: 60px;
          height: 60px;
          margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: transform 0.3s ease;
        }

        .stat-number-enhanced {
          font-size: 3rem;
          font-weight: 800;
          color: var(--sec-color);
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label-enhanced {
          font-size: 1.1rem;
          color: #6b7280;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .stat-card-enhanced:hover .stat-icon-enhanced {
          transform: scale(1.1) rotate(10deg);
        }

        .member-flash-container {
          filter: drop-shadow(0 4px 12px rgba(3, 135, 57, 0.1));
          transition: filter 0.3s ease;
        }

        .member-flash-container:hover {
          filter: drop-shadow(0 8px 25px rgba(3, 135, 57, 0.2));
        }

        @media (max-width: 768px) {
          .floating-elements { opacity: 0.5; }
          .stats-grid-enhanced { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 480px) {
          .stats-grid-enhanced { grid-template-columns: 1fr; }
          .floating-elements { display: none; }
        }
      `}</style>
    </Layout>
  );
};

export default AboutsUsPage;