import classes from "./Header.module.css";
import logo from "../../assets/images/logo_new_w.png";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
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
import NavMenu from "./NavMenu";
import MegaMenu from "./MegaMenu";

const Header = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm")); // Check if screen size is xs or sm

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // State management for dropdown menus
  const [anchorEl, setAnchorEl] = useState(null);
  const [raceMenuAnchorEl, setRaceMenuAnchorEl] = useState(null);
  const [scrfMenuAnchorEl, setScrfMenuAnchorEl] = useState(null);

  // Menu open states
  const languageMenuOpen = Boolean(anchorEl);
  const isRaceMenuOpen = Boolean(raceMenuAnchorEl);
  const isScrfMenuOpen = Boolean(scrfMenuAnchorEl);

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

  // Race menu handlers
  const handleRaceMenuClick = (event) => {
    setRaceMenuAnchorEl(event.currentTarget);
  };

  const handleRaceMenuClose = () => {
    setRaceMenuAnchorEl(null);
  };

  // Scrf menu handlers
  const handleScrfMenuClick = (event) => {
    setScrfMenuAnchorEl(event.currentTarget);
  };

  const handleScrfMenuClose = () => {
    setScrfMenuAnchorEl(null);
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
          icon: "fa fa-trophy",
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
          icon: "fa fa-trophy",
        },
        {
          to: "/races/programme",
          text: t("hump peak"),
          icon: "fa fa-calendar-alt",
          items: [
            {
              to: "Camel-of-the-season",
              text: t("Camel of the season"),
              icon: "fa fa-trophy",
            }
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
          icon: "fa fa-trophy",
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

  // List items component
  const listItems = (
    <List sx={{ display: "flex", alignItems: "center", padding: 0 }}>
      {menuItems.map((item, index) => (
        <ListItem
          key={index}
          sx={{
            padding: 0,
            width: "auto",
          }}
        >
          {item.dropdown ? (
            <>
              {item.text === t("Track Racing") || item.text === t("Season Awards") ? (
                <>
                  <Button
                    aria-controls={isRaceMenuOpen ? "race-menu" : undefined}
                    aria-haspopup="true"
                    onClick={handleRaceMenuClick}
                    className={classes.navLink}
                    style={{ padding: "0" }}
                  >
                    {item.text}
                  </Button>
                  <Menu
                    id="race-menu"
                    anchorEl={raceMenuAnchorEl}
                    open={isRaceMenuOpen}
                    onClose={handleRaceMenuClose}
                    sx={{ mt: 1 }}
                  >
                    {item.subItems.map((subItem, subIndex) => (
                      <MenuItem
                        key={subIndex}
                        component={NavLink}
                        className={classes.navLinkRacres}
                        to={subItem.to}
                        onClick={handleRaceMenuClose}
                      >
                        <i
                          className={subItem.icon}
                          style={{
                            color: "var(--main-color)",
                            margin: "0 0.2em",
                          }}
                        ></i>
                        {subItem.text}
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              ) : (
                <>
                  <Button
                    aria-controls={isScrfMenuOpen ? "scrf-menu" : undefined}
                    aria-haspopup="true"
                    onClick={handleScrfMenuClick}
                    className={classes.navLink}
                    style={{ padding: "0" }}
                  >
                    {item.text}
                  </Button>
                  <Menu
                    id="scrf-menu"
                    anchorEl={scrfMenuAnchorEl}
                    open={isScrfMenuOpen}
                    onClose={handleScrfMenuClose}
                    sx={{ mt: 1 }}
                  >
                    {item.subItems.map((subItem, subIndex) => (
                      <MenuItem
                        key={subIndex}
                        component="a"
                        href={subItem.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleScrfMenuClose}
                      >
                        <i
                          className={subItem.icon}
                          style={{
                            color: "var(--main-color)",
                            margin: "0 0.2em",
                          }}
                        ></i>
                        {subItem.text}
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              )}
            </>
          ) : (
            <NavLink
              to={item.to}
              exact={item.to === "/"}
              className={({ isActive }) =>
                `${isActive ? classes.activeLink : classes.navLink}`
              }
              style={
                item.text === t("Sign In")
                  ? {
                    color: isSmallScreen ? "#fff important" : "#000",
                    backgroundColor: isSmallScreen
                      ? "#fff"
                      : "var(--main-color)",
                    // color: "white !important",
                    padding: "0.5em",
                  }
                  : {
                    // color: "#000 important",
                  }
              }
            >
              <ListItemText
                sx={{
                  color: "white",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                primary={item.text}
              />
            </NavLink>
          )}
        </ListItem>
      ))}

      {/* Language Selector Button */}
      <div>
        <Button
          id="language-button"
          aria-controls={languageMenuOpen ? "language-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={languageMenuOpen ? "true" : undefined}
          onClick={handleLanguageClick}
        >
          <MdOutlineLanguage color={isSmallScreen ? "#000" : "#fff"} />{" "}
          {/* Conditional color */}
        </Button>

        {/* Language Menu */}
        <Menu
          id="language-menu"
          anchorEl={anchorEl}
          open={languageMenuOpen}
          onClose={handleLanguageClose}
          anchorOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
        >
          {languages.map((lang) => (
            <MenuItem
              key={lang.name}
              value={lang.code}
              onClick={() => handleLanguageChange(lang)}
              sx={{ display: "flex", alignItems: "center" }}
            >
              <ReactCountryFlag
                countryCode={lang.country_code}
                svg
                style={{
                  width: "1em",
                  height: "1em",
                  marginRight: "10px",
                }}
              />
              {lang.name}
            </MenuItem>
          ))}
        </Menu>
      </div>
    </List>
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
        <div className={classes.links}>
          {isSmallScreen ? (
            <NavMenu 
              classes={classes} 
              isSmallScreen={isSmallScreen} 
              t={t} 
              dir={currentLanguage?.dir || "ltr"} 
            />
          ) : (
            <MegaMenu 
              classes={classes} 
              t={t} 
              dir={currentLanguage?.dir || "ltr"} 
            />
          )}
        </div>

        <Drawer
          anchor="right"
          open={isMobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          className={classes.drawer}
        >
          <div className={classes.mobileLinks}>
            <NavMenu 
              classes={classes} 
              isSmallScreen={true} 
              t={t} 
              dir={currentLanguage?.dir || "ltr"} 
            />
          </div>
        </Drawer>
      </div>
    </div>
  );
};

export default Header;
