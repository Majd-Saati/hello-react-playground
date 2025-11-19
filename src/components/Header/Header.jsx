import classes from "./Header.module.css";
import logo from "../../assets/images/logo_new_w.png";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Drawer,
  IconButton,
  MenuItem,
  Button,
  Menu,
  useMediaQuery,
  useTheme,
} from "@material-ui/core";
import MenuIcon from "@material-ui/icons/Menu";
import i18n from "../../localization/index";
import { useTranslation } from "react-i18next";
import cookies from "js-cookie";
import { MdOutlineLanguage } from "react-icons/md";
import ReactCountryFlag from "react-country-flag";
import MegaMenu from "./MegaMenu";
import icon1 from "../../assets/icons/1.svg";
import icon2 from "../../assets/icons/2.svg";
import icon3 from "../../assets/icons/3.svg";
import icon4 from "../../assets/icons/4.svg";
import icon5 from "../../assets/icons/5.svg";
import icon7 from "../../assets/icons/7.svg";

const Header = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery("(max-width: 1023px)"); // Show drawer on screens below 1024px

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // State management for dropdown menus
  const [anchorEl, setAnchorEl] = useState(null);

  // Menu open states
  const languageMenuOpen = Boolean(anchorEl);

  // Language settings
  const languages = [
    { code: "en", name: "English", country_code: "gb" },
    { code: "ar", name: "Arabic", country_code: "sa", dir: "rtl" },
  ];

  const currentLanguageCode = cookies.get("i18next") || "en";
  const currentLanguage = languages.find((l) => l.code === currentLanguageCode);

  useEffect(() => {
    document.body.dir = currentLanguage.dir || "ltr";

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentLanguage]);

  // Mobile menu toggle
  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Language menu handlers
  const handleLanguageClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLanguageClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang?.code);
    setAnchorEl(null);
  };

  // Menu items data
  const menuItems = [
    { to: "/", text: t("Home") },

    {
      to: "/races",
      text: t("Track Racing"),
      dropdown: true,
      subItems: [
        {
          to: "/races/results",
          text: t("Races Results"),
          icon: "FaFlagCheckered",
        },
        {
          to: "/races/programme",
          text: t("Races Programme"),
          icon: "FaCalendarAlt",
        },
      ],
    },
    {
      to: "/scrf-races",
      text: t("Scrf Races"),
      dropdown: true,
      subItems: [
        {
          to: "https://scrf.sa/مسابقة-الاتحاد-السعودي-للهجن/نتائج-السباق",
          text: t("Races Results"),
          icon: "FaFlagCheckered",
        },
        {
          to: "https://scrf.sa/مسابقة-الاتحاد-السعودي-للهجن/برنامج-المسابقة",
          text: t("Races Programme"),
          icon: "FaCalendarAlt",
        },
      ],
    },

    {
      text: t("Season Awards"),
      dropdown: true,
      subItems:
       [
        {
          to: "/Sword-of-points",
          text: t("Sword Of Points"),
          icon: icon7,
          isSvg: true,
        },
        {
          text: t("Sanam Peak"),
          dropdown: true,
          icon: "FaMountain",
          subItems: [
            {
              to: "/trainer-of-the-season",
              text: t("Trainer of the Season"),
              icon: icon4,
              isSvg: true,
            },
            {
              to: "/camel-of-the-season",
              text: t("Camel of the Season"),
              icon: icon5,
              isSvg: true,
            },
      {
        to: "/best-photo",
        text: t("Best Photo"),
        icon: icon3,
        isSvg: true,
      },
      {
        to: "/best-content-creator",
        text: t("Best Content Creator"),
        icon: icon2,
        isSvg: true,
      },
      {
        to: "/best-media-coverage",
        text: t("Best Media Coverage"),
        icon: icon1,
        isSvg: true,
      },
          ],
        },
      ],
    },
    { to: "/contact", text: t("Contact") },
    { to: "/news", text: t("News") },
    { to: "/regulations", text: t("Regulations") },
    { to: "/about-us", text: t("About Us") },
    {
      to: "https://system.scrf.com.sa/camords/r/camel_manager/camel-manager/login?",
      text: t("Sign In"),
    },

  ];

  // Desktop menu component
  const desktopMenu = (
    <div className={classes.desktopMenu}>
      <MegaMenu
        menuItems={menuItems}
        isSmallScreen={isSmallScreen}
        onLanguageChange={handleLanguageChange}
        onMenuClose={closeMobileMenu}
      />
    </div>
  );

  // Mobile menu component
  const mobileMenu = (
    <div className={classes.mobileMenuContent}>
      <MegaMenu
        menuItems={menuItems}
        isSmallScreen={isSmallScreen}
        onLanguageChange={(lang) => {
          handleLanguageChange(lang);
          closeMobileMenu();
        }}
        onMenuClose={closeMobileMenu}
      />
    </div>
  );

  const languageSwitcher = (
    <div className={classes.languageSwitcher}>
      <button
        className={`${classes.languageOption} ${
          currentLanguageCode === "en" ? classes.activeLanguage : ""
        }`}
        onClick={() => handleLanguageChange({ code: "en", name: "English", country_code: "gb" })}
      >
        English
      </button>
      <span className={classes.languageSeparator}>/</span>
      <button
        className={`${classes.languageOption} ${
          currentLanguageCode === "ar" ? classes.activeLanguage : ""
        }`}
        onClick={() => handleLanguageChange({ code: "ar", name: "Arabic", country_code: "sa" })}
      >
        العربية
      </button>
    </div>
  );

  return (
    <div className={`${classes.main} ${scrolled ? classes.scrolled : ""}`}>
      <div className={classes.nav}>
        <NavLink to="/" className={classes.logo}>
          <img src={logo} alt="Logo" />
        </NavLink>

        {!isSmallScreen && (
          <>
            <div className={classes.links}>{desktopMenu}</div>
            {languageSwitcher}
          </>
        )}

        {isSmallScreen && (
          <div className={classes.mobileControls}>
            {languageSwitcher}
            <IconButton className={classes.burgerMenu} onClick={toggleMobileMenu}>
              <MenuIcon />
            </IconButton>
          </div>
        )}

        <Drawer
          anchor={currentLanguageCode === "ar" ? "left" : "right"}
          open={isMobileMenuOpen}
          onClose={closeMobileMenu}
          className={classes.drawer}
          PaperProps={{
            style: {
              width: "85vw !important",
              maxWidth: "350px !important",
              backgroundColor: "#fff",
              padding: 0,
            },
          }}
        >
          <div
            className={classes.mobileLinks}
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {mobileMenu}
          </div>
        </Drawer>
      </div>
    </div>
  );
};

export default Header;
