import classes from "./Header.module.css";
import logo from "../../assets/images/brand/logo-wcs.webp";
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

const Header = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery("(max-width: 1399px)"); // Drawer until desktop nav fits cleanly

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);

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
  }, [currentLanguage]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateHeaderVisibility = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      setScrolled(currentScrollY > 24);

      // Keep header visible near the top or while mobile menu is open
      if (currentScrollY < 80 || isMobileMenuOpen) {
        setHeaderHidden(false);
      } else if (delta > 6) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }

      lastScrollY = currentScrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderVisibility);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobileMenuOpen]);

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

  // Menu items data (logo already links to Home)
  const menuItems = [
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
      text: t("WCS Races"),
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
          icon: "Swords",
        },
        {
          text: t("Sanam Peak"),
          dropdown: true,
          icon: "FaMountain",
          subItems: [
            {
              to: "/trainer-of-the-season",
              text: t("Trainer of the Season"),
              icon: "FaUserTie",
            },
            {
              to: "/camel-of-the-season",
              text: t("Camel of the Season"),
              icon: "FaPaw",
            },
            {
              to: "/best-photo",
              text: t("Best Photo"),
              icon: "FaCamera",
            },
            {
              to: "/best-content-creator",
              text: t("Best Content Creator"),
              icon: "FaVideo",
            },
            {
              to: "/best-media-coverage",
              text: t("Best Media Coverage"),
              icon: "FaNewspaper",
            },
          ],
        },
      ],
    },
    { to: "/contact", text: t("Contact") },
    { to: "/news", text: t("News") },
    { to: "/regulations", text: t("Regulations") },
    { to: "/about-us", text: t("About Us") },
  ];

  const signInUrl =
    "https://system.scrf.com.sa/camords/r/camel_manager/camel-manager/login?";

  const mobileMenuItems = [
    ...menuItems,
    { to: signInUrl, text: t("Sign In") },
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
        menuItems={mobileMenuItems}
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
    <div
      className={`${classes.main} ${scrolled ? classes.scrolled : ""} ${
        headerHidden ? classes.headerHidden : ""
      }`}
    >
      <div className={classes.nav}>
        <NavLink to="/" className={classes.logo}>
          <img src={logo} alt="World Camelids Sport" />
        </NavLink>

        {!isSmallScreen && (
          <>
            <div className={classes.links}>{desktopMenu}</div>
            <div className={classes.headerActions}>
              <a
                href={signInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={classes.signInButton}
              >
                {t("Sign In")}
              </a>
              {languageSwitcher}
            </div>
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
            className: classes.drawerPaper,
            style: {
              backgroundColor: "#fff",
              padding: 0,
            },
          }}
        >
          <div className={classes.mobileLinks}>{mobileMenu}</div>
        </Drawer>
      </div>
    </div>
  );
};

export default Header;
