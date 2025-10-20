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
    const dir = currentLanguage.dir || "ltr";
    document.body.dir = dir;
    document.documentElement.lang = currentLanguage.code;
    document.documentElement.setAttribute('lang', currentLanguage.code);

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
    // { to: "/", text: t("Home") },

    {
      to: "/races",
      text: t("Track Racing"),
      dropdown: true,
      subItems: [
        {
          to: "/races/results",
          text: t("Races Results"),
          icon: "fa fa-flag-checkered",
        },
        {
          to: "/races/programme",
          text: t("Races Programme"),
          icon: "fa fa-calendar-alt",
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
          icon: "fa fa-flag-checkered",
        },
        {
          to: "https://scrf.sa/مسابقة-الاتحاد-السعودي-للهجن/برنامج-المسابقة",
          text: t("Races Programme"),
          icon: "fa fa-calendar-alt",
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
          icon: "Swordsap",
          isLucide: true,
        },
        {
          text: t("Sanam Peak"),
          dropdown: true,
          icon: "fa fa-mountain",
          subItems: [
            {
              to: "/trainer-of-the-season",
              text: t("Trainer of the Season"),
              icon: "fa fa-user-tie",
            },
            {
              to: "/camel-of-the-season",
              text: t("Camel of the Season"),
        icon: "fa fa-paw", // FA6: use "fa-solid fa-camel"; fallback: "fa fa-paw"
            },
      {
        to: "/best-photo",
        text: t("Best Photo"),
        icon: "fa fa-camera",
      },
      {
        to: "/best-content-creator",
        text: t("Best Content Creator"),
        icon: "fa fa-video", // FA6 alt: "fa-solid fa-clapperboard"
      },
      {
        to: "/best-media-coverage",
        text: t("Best Media Coverage"),
        icon: "fa fa-newspaper",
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
      text: t("Language"),
      dropdown: true,
      isLanguageMenu: true,
      subItems: languages.map(lang => ({
        code: lang.code,
        text: lang.name,
        country_code: lang.country_code,
        icon: "fa fa-language",
        isLanguageItem: true
      }))
    },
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

  return (
    <div className={`${classes.main} ${scrolled ? classes.scrolled : ""}`}>
      <div className={classes.nav}>
        <NavLink to="/" className={classes.logo}>
          <img src={logo} alt="Logo" />
        </NavLink>

        {isSmallScreen && (
          <IconButton
            className={classes.burgerMenu}
            onClick={toggleMobileMenu}
          >
            <MenuIcon />
          </IconButton>
        )}

        {!isSmallScreen && (
          <div className={classes.links}>
            {desktopMenu}
          </div>
        )}

        <Drawer
          anchor={currentLanguageCode === 'ar' ? 'left' : 'right'}
          open={isMobileMenuOpen}
          onClose={closeMobileMenu}
          className={classes.drawer}
          PaperProps={{
            style: {
              width: '85vw !important',
              maxWidth: '350px !important',
              backgroundColor: '#fff',
              padding: 0
            }
          }}
        >
          <div
            className={classes.mobileLinks}
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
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
