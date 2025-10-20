/* eslint-disable react/prop-types */
import styles from "./Footer.module.css";
import { useTranslation } from "react-i18next";
import logo from "../../assets/images/logo_new_w.png";
import f1 from "../../assets/images/footerImages/f1.webp";
import f2 from "../../assets/images/footerImages/f2.webp";
import f3 from "../../assets/images/footerImages/f3.webp";
import f4 from "../../assets/images/footerImages/f4.webp";
import f5 from "../../assets/images/footerImages/f5.webp";
import f6 from "../../assets/images/footerImages/f6.webp";
import { useSelector } from "react-redux";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  const info = useSelector((state) => state.dataSlice.info);
  console.log("info", info);
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const socialLinks = [
    // { href: "", className: styles.facebook, iconClass: "fab fa-facebook-f" },
    {
      href: "https://twitter.com/scrfsa",
      className: styles.twitter,
      iconComponent: <FaXTwitter />,
    },
    {
      href: "https://www.youtube.com/@scrfsa",
      className: styles.youtube,
      iconClass: "fab fa-youtube",
    },
    {
      href: "https://www.linkedin.com/in/scrfsa?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      className: styles.linkedin,
      iconClass: "fab fa-linkedin-in",
    },
    {
      href: "https://www.snapchat.com/add/scrfsa",
      className: styles.snapchat,
      iconClass: "fab fa-snapchat-ghost",
    },
    {
      href: "https://www.instagram.com/scrfsa/",
      className: styles.instagram,
      iconClass: "fab fa-instagram",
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
            <img className={styles.logo} src={logo} alt="Logo" />
            <ul className={styles.social}>
              {socialLinks.map(
                ({ href, className, iconClass, iconComponent }, index) => (
                  <li key={index}>
                    <a
                      href={href}
                      className={className}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {iconComponent ? (
                        iconComponent
                      ) : (
                        <i className={iconClass}></i>
                      )}
                    </a>
                  </li>
                )
              )}
            </ul>
            <p className={styles.text}>
              {t("footer_site_title")}
            </p>
            
            <div className={styles.appDownload}>
              <h4 className={styles.appDownloadTitle}>{t("Download App")}</h4>
              <div className={styles.appButtons}>
                <a 
                  href="https://apps.apple.com/sa/app/hejn/id6743452655" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.appButton}
                >
                  <i className="fab fa-apple"></i>
                  <div className={styles.appButtonText}>
                    <span className={styles.appButtonSmall}>{t("Download on the")}</span>
                    <span className={styles.appButtonLarge}>App Store</span>
                  </div>
                </a>
                <a 
                  href="https://play.google.com/store/apps/details?id=com.hijn.app&hl=en" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.appButton}
                >
                  <i className="fab fa-google-play"></i>
                  <div className={styles.appButtonText}>
                    <span className={styles.appButtonSmall}>{t("GET IT ON")}</span>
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
                icon: "fas fa-map-marker-alt",
                text: isRTL ? info?.address?.value_bl : info?.address?.value,
              },
              {
                icon: "fas fa-envelope", // Changed to email icon
                text: (
                  <>
                    <span>info@scrf.sa</span>
                  </>
                ),
              },
              {
                icon: "fas fa-phone-volume",
                text: (
                  <>
                    <span key="1">{info?.numbers?.value?.split(";")[0]}</span>
                    <span key="2">{info?.numbers?.value?.split(";")[1]}</span>
                  </>
                ),
              },
              {
                icon: "far fa-clock fa-fw",
                text: [
                  <span key="1">
                      {info?.hours?.value_bl}
                  </span>,
                ],
              },
            ].map(({ icon, text }, index) => (
              <div key={index} className={styles.line}>
                <i className={`${icon} fa-fw`}></i>
                <div className={styles.info}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className={styles.copyright}>
        {t("Made By Saudi Camel Racing Federation")}
      </p>
    </div>
  );
};

export default Footer;
