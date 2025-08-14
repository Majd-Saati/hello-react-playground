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
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md")); // Show mobile menu on medium and smaller screens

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
    { to: "/contact", text: t("Contact") },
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
      to: "/races",
      text: t("Season Awards"),
      dropdown: true,
      subItems: [
        {
          to: "Sword-of-points",
          text: t("Sword Of Points"),
          icon: "lucide-sword",
        },
        {
          text: t("hump peak"),
          icon: "fa fa-mountain",
          items: [
            {
              to: "/camel-of-the-season",
              text: t("Camel of the season"),
              icon: "fa fa-crown",
            },
            {
              to: "/trainer-of-the-season",
              text: t("Trainer of the Season"),
              icon: "fa fa-user-tie",
            },
            {
              to: "/best-Photo",
              text: t("Best Photo"),
              icon: "fa fa-camera",
            },
            {
              to: "/best-content-creator",
              text: t("Best Content Creator"),
              icon: "fa fa-video",
            },
            {
              to: "/best-media-coverage",
              text: t("Best media coverage"),
              icon: "fa fa-newspaper",
            },
          ]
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
      <MegaMenu menuItems={menuItems} isSmallScreen={isSmallScreen} />

      {/* Language Selector Button */}
      <div className={classes.languageSelector}>
        <Button
          id="language-button"
          aria-controls={languageMenuOpen ? "language-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={languageMenuOpen ? "true" : undefined}
          onClick={handleLanguageClick}
          className={classes.languageButton}
        >
          <MdOutlineLanguage color="#fff" />
        </Button>

        {/* Language Menu */}
        <Menu
          id="language-menu"
          anchorEl={anchorEl}
          open={languageMenuOpen}
          onClose={handleLanguageClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "center",
          }}
          PaperProps={{
            className: classes.megaMenuDropdown,
            style: {
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: '#fff',
              borderRadius: '0 0 12px 12px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              border: '1px solid #e2e8f0',
              marginTop: '0',
              padding: '1rem',
              minWidth: '200px',
              zIndex: 9999
            }
          }}
        >
          {languages.map((lang) => (
            <MenuItem
              key={lang.name}
              value={lang.code}
              onClick={() => handleLanguageChange(lang)}
              className={classes.megaMenuLink}
              sx={{
                display: "flex",
                alignItems: "center",
                padding: "0.75rem 1rem",
                fontSize: "14px",
                fontWeight: 500,
                borderRadius: "8px",
                marginBottom: "0.5rem",
                color: "#1f2937",
                transition: "all 0.3s ease",
                '&:hover': {
                  backgroundColor: 'var(--main-color)',
                  color: '#fff',
                  transform: 'translateX(4px)'
                },
                '&:last-child': {
                  marginBottom: 0
                }
              }}
            >
              <ReactCountryFlag
                countryCode={lang.country_code}
                svg
                style={{
                  width: "1.2em",
                  height: "1.2em",
                  marginRight: "12px",
                }}
              />
              {lang.name}
            </MenuItem>
          ))}
        </Menu>
      </div>
    </div>
  );

  // Mobile menu component
  const mobileMenu = (
    <div className={classes.mobileMenuContent}>
      <MegaMenu menuItems={menuItems} isSmallScreen={isSmallScreen} />

      {/* Mobile Language Selector */}
      <div className={classes.mobileLanguageSelector}>
        <Button
          id="mobile-language-button"
          aria-controls={languageMenuOpen ? "mobile-language-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={languageMenuOpen ? "true" : undefined}
          onClick={handleLanguageClick}
          className={classes.mobileLanguageButton}
        >
          <MdOutlineLanguage color="#333" />
          <span style={{ marginLeft: '8px', color: '#333' }}>Language</span>
        </Button>
      </div>
    </div>
  );

  return (
    <div className={`${classes.main} ${scrolled ? classes.scrolled : ""}`}>
      <div className={classes.nav}>
        <div className={classes.logo}>
          <img src={logo} alt="Logo" />
        </div>

        <IconButton className={classes.burgerMenu} onClick={toggleMobileMenu}>
          <MenuIcon />
        </IconButton>

        <div className={classes.links}>{desktopMenu}</div>

        <Drawer
          anchor="right"
          open={isMobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          className={classes.drawer}
          PaperProps={{
            style: {
              width: '100%',
              maxWidth: '400px',
              backgroundColor: '#fff'
            }
          }}
        >
          <div className={classes.mobileLinks}>{mobileMenu}</div>
        </Drawer>
      </div>
    </div>
  );
};

export default Header;
