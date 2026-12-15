/* eslint-disable react/prop-types */
import styles from "./Footer.module.css";
import { useTranslation } from "react-i18next";
import logo from "../../assets/images/brand/logo-wcs.webp";
import f1 from "../../assets/images/footer-gallery/f1.jpg";
import f2 from "../../assets/images/footer-gallery/f2.JPG";
import f3 from "../../assets/images/footer-gallery/f3.JPG";
import f4 from "../../assets/images/footer-gallery/f4.JPG";
import f5 from "../../assets/images/footer-gallery/f5.JPG";
import f6 from "../../assets/images/footer-gallery/f6.JPG";
import { useSelector } from "react-redux";
import {  FaYoutube, FaLinkedinIn, FaSnapchat, FaInstagram, FaApple, FaGooglePlay, FaMapMarkerAlt, FaEnvelope, FaPhoneVolume, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaXTwitter } from "react-icons/fa6";
import { applyBrandName } from "../../util/util";

const Footer = () => {
  const info = useSelector((state) => state.dataSlice.info);
  console.log("info", info);
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const socialLinks = [
    {
      href: "https://twitter.com/scrfsa",
      className: styles.twitter,
      iconComponent: <FaXTwitter />,
    },
    {
      href: "https://www.youtube.com/@scrfsa",
      className: styles.youtube,
      iconComponent: <FaYoutube />,
    },
    {
      href: "https://www.linkedin.com/in/scrfsa?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      className: styles.linkedin,
      iconComponent: <FaLinkedinIn />,
    },
    {
      href: "https://www.snapchat.com/add/scrfsa",
      className: styles.snapchat,
      iconComponent: <FaSnapchat />,
    },
    {
      href: "https://www.instagram.com/scrfsa/",
      className: styles.instagram,
      iconComponent: <FaInstagram />,
    },
  ];
  const importantLinks = [
    { text: "Home", href: "/", title: t("Go to Home") },
    { text: "News", href: "/news", title: t("Read Latest News") },
    { text: "Contact Us", href: "/contact", title: t("Get in Touch") },
    { text: "Regulations", href: "/regulations", title: t("View Regulations") },
  ];

  // const importantLinks = ["Home", "News", "Contact Us", "Regulations"].map(t);

  const galleryImages = [f1, f2, f3, f4, f5, f6];

  return (
    <div className={styles.footer}>
      <div className="container">
        <div className={styles.container}>
          <div className={styles.box}>
            <img className={styles.logo} src={logo} alt="World Camelids Sport" />
            <ul className={styles.social}>
              {socialLinks.map(
                ({ href, className, iconComponent }, index) => (
                  <li key={index}>
                    <a
                      href={href}
                      className={className}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {iconComponent}
                    </a>
                  </li>
                )
              )}
            </ul>
            <p className={styles.text}>
              {t("footer_site_title")}
            </p>

            <div className={styles.appDownload}>
              <div className={styles.appButtons}>
                <a
                  href="https://apps.apple.com/sa/app/hejn/id6743452655"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.appButton}
                >
                  <FaApple />
                  <div className={styles.appButtonText}>
                    {/* <span className={styles.appButtonSmall}>{t("Download_on")}</span> */}
                    <span className={styles.appButtonLarge}>App Store</span>
                  </div>
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.hijn.app&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.appButton}
                >
                  <FaGooglePlay />
                  <div className={styles.appButtonText}>
                    {/* <span className={styles.appButtonSmall}>{t("GET_IT_ON")}</span> */}
                    <span className={styles.appButtonLarge}>Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className={styles.box}>
            <ul className={styles.links}>
              {importantLinks.map((text, index) => (
                <li key={index}>
                  <Link to={text.href}>{text.title}</Link>
                </li>
              ))}
            </ul>
            <div className={styles.galleryGrid}>
              {galleryImages.map((image, index) => (
                <img
                  key={index}
                  className={styles.footerGalleryimg}
                  decoding="async"
                  loading="lazy"
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className={styles.box}>
            {[
              {
                Icon: FaMapMarkerAlt,
                text: applyBrandName(isRTL ? info?.address?.value_bl : info?.address?.value),
              },
              {
                Icon: FaEnvelope,
                text: (
                  <>
                    <span>info@scrf.sa</span>
                  </>
                ),
              },
              {
                Icon: FaPhoneVolume,
                text: (
                  <>
                    <span key="1">{info?.numbers?.value?.split(";")[0]}</span>
                    <span key="2">{info?.numbers?.value?.split(";")[1]}</span>
                  </>
                ),
              },
              {
                Icon: FaClock,
                text: [
                  <span key="1">
                    {info?.hours?.value_bl}
                  </span>,
                ],
              },
            ].map(({ Icon, text }, index) => (
              <div key={index} className={styles.line}>
                <Icon className={styles.lineIcon} />
                <div className={styles.info}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className={styles.copyright}>
        {t("Made By World Camelids Sport")}
      </p>
    </div>
  );
};

export default Footer;