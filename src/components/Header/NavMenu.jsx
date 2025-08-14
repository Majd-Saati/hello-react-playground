// NavMenu.jsx
import React, { useMemo, useState, Fragment } from "react";
import { NavLink } from "react-router-dom";
import {
  Button,
  List,
  ListItem,
  ListItemText,
  Menu,
  MenuItem,
} from "@mui/material";
import { ChevronRight, ChevronLeft } from "@mui/icons-material";

// ---- Helpers
const isExternalHref = (to) => /^https?:\/\//i.test(to);

const dirAwareIcons = { ltr: <ChevronRight fontSize="small" />, rtl: <ChevronLeft fontSize="small" /> };

const anchorFor = (dir, level) => ({
  anchorOrigin: level === 0
    ? { vertical: "bottom", horizontal: "center" }
    : { vertical: "top", horizontal: dir === "rtl" ? "left" : "right" },
  transformOrigin: level === 0
    ? { vertical: "top", horizontal: "center" }
    : { vertical: "top", horizontal: dir === "rtl" ? "right" : "left" },
  MenuListProps: {
    sx: {
      backgroundColor: level === 0 ? "#fff" : "#f8f9fa",
      border: "1px solid #e0e0e0",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      minWidth: level === 0 ? "200px" : "180px",
      zIndex: 9999,
    }
  }
});

// ---- Recursive renderer
function RenderMenuItems({
  items,
  level,
  dir,
  classes,
  anchors,
  openMenu,
  closeMenu,
  closeAll,
}) {
  return items.map((item) => {
    if (item.type === "menu") {
      const open = Boolean(anchors[item.key]);
      return (
        <Fragment key={item.key}>
          <MenuItem
            onClick={(e) => openMenu(item.key, e.currentTarget)}
            className={classes?.navLinkRacres}
            dense
            sx={{
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              "&:hover": {
                backgroundColor: "#f5f5f5",
              }
            }}
          >
            {item.icon && (
              <i
                className={item.icon}
                style={{ color: "var(--main-color)", marginRight: "0.4em" }}
              />
            )}
            <ListItemText primary={item.label} />
            {dirAwareIcons[dir || "ltr"]}
          </MenuItem>

          <Menu
            id={`${item.key}-submenu`}
            anchorEl={anchors[item.key]}
            open={open}
            onClose={() => closeMenu(item.key)}
            {...anchorFor(dir, level)}
            disableAutoFocusItem
            sx={{
              "& .MuiPaper-root": {
                backgroundColor: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                minWidth: "200px",
                zIndex: 9999,
                marginTop: level === 0 ? "4px" : "0",
              }
            }}
          >
            <RenderMenuItems
              items={item.items || []}
              level={level + 1}
              dir={dir}
              classes={classes}
              anchors={anchors}
              openMenu={openMenu}
              closeMenu={closeMenu}
              closeAll={closeAll}
            />
          </Menu>
        </Fragment>
      );
    }

    // Link leaf
    const content = (
      <>
        {item.icon && (
          <i
            className={item.icon}
            style={{ color: "var(--main-color)", marginRight: "0.4em" }}
          />
        )}
        {item.label}
      </>
    );

    // Internal vs external
    if (item.external || isExternalHref(item.to)) {
      return (
        <MenuItem
          key={item.key}
          component="a"
          href={item.to}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeAll}
          dense
          sx={{
            padding: "12px 16px",
            "&:hover": {
              backgroundColor: "#f5f5f5",
            }
          }}
        >
          {content}
        </MenuItem>
      );
    }

    return (
      <MenuItem
        key={item.key}
        component={NavLink}
        to={item.to}
        onClick={closeAll}
        dense
        sx={{
          padding: "12px 16px",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          }
        }}
      >
        {content}
      </MenuItem>
    );
  });
}

// ---- Top-level menu
export default function NavMenu({
  classes,
  isSmallScreen,
  t,
  dir = typeof document !== "undefined" ? document.body.dir : "ltr",
}) {
  // STATE: anchor map { [key]: HTMLElement|null }
  const [anchors, setAnchors] = useState({});

  const openMenu = (key, el) => setAnchors((s) => ({ ...s, [key]: el }));
  const closeMenu = (key) =>
    setAnchors((s) => {
      const copy = { ...s };
      delete copy[key];
      return copy;
    });
  const closeAll = () => setAnchors({});

  // CONFIG: one clean data tree (supports deep nesting)
  const items = useMemo(
    () => [
      { key: "home", type: "link", to: "/", label: t("Home") },
      { key: "contact", type: "link", to: "/contact", label: t("Contact") },

      {
        key: "track",
        type: "menu",
        label: t("Track Racing"),
        items: [
          {
            key: "track-results",
            type: "link",
            to: "/races/results",
            label: t("Races Results"),
            icon: "fa fa-trophy",
          },
          {
            key: "track-program",
            type: "link",
            to: "/races/programme",
            label: t("Races Programme"),
            icon: "fa fa-calendar-alt",
          },
        ],
      },

      {
        key: "awards",
        type: "menu",
        label: t("Season Awards"),
        items: [
          {
            key: "sword-points",
            type: "link",
            to: "/races/Sword-of-points",
            label: t("Sword Of Points"),
            icon: "fa fa-trophy",
          },
          // NESTED SUBMENU EXAMPLE (your "hump peak")
          {
            key: "hump-peak",
            type: "menu",
            label: t("hump peak"),
            icon: "fa fa-calendar-alt",
            items: [
              {
                key: "hump-ranking",
                type: "link",
                to: "/races/hump-peak/ranking",
                label: t("Ranking"),
              },
              {
                key: "hump-program",
                type: "link",
                to: "/races/hump-peak/programme",
                label: t("Programme"),
              },
            ],
          },
        ],
      },

      {
        key: "scrf",
        type: "menu",
        label: t("Scrf Races"),
        items: [
          {
            key: "scrf-results",
            type: "link",
            to: "https://scrf.sa/مسابقة-الاتحاد-السعودي-للهجن/نتائج-السباق",
            label: t("Races Results"),
            icon: "fa fa-trophy",
            external: true,
          },
          {
            key: "scrf-program",
            type: "link",
            to: "https://scrf.sa/مسابقة-الاتحاد-السعودي-للهجن/برنامج-المسابقة",
            label: t("Races Programme"),
            icon: "fa fa-calendar-alt",
            external: true,
          },
        ],
      },

      { key: "news", type: "link", to: "/news", label: t("News") },
      { key: "regs", type: "link", to: "/regulations", label: t("Regulations") },
      { key: "about", type: "link", to: "/about-us", label: t("About Us") },

      // CTA
      {
        key: "signin",
        type: "link",
        to: "https://system.scrf.com.sa/camords/r/camel_manager/camel-manager/login?",
        label: t("Sign In"),
        external: true,
        cta: true,
      },
    ],
    [t]
  );

  return (
    <List sx={{ display: "flex", alignItems: "center", p: 0, gap: 1 }}>
      {items.map((item) => {
        if (item.type === "menu") {
          const open = Boolean(anchors[item.key]);
          return (
            <ListItem key={item.key} sx={{ p: 0, width: "auto" }}>
              <Button
                aria-controls={open ? `${item.key}-menu` : undefined}
                aria-haspopup="true"
                onClick={(e) => openMenu(item.key, e.currentTarget)}
                className={classes?.navLink}
                style={{ padding: 0 }}
              >
                {item.label}
              </Button>

              <Menu
                id={`${item.key}-menu`}
                anchorEl={anchors[item.key]}
                open={open}
                onClose={() => closeMenu(item.key)}
                {...anchorFor(dir, 0)}
                sx={{
                  "& .MuiPaper-root": {
                    backgroundColor: "#fff",
                    border: "1px solid #e0e0e0",
                    borderRadius: "8px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    minWidth: "220px",
                    zIndex: 9999,
                    marginTop: "8px",
                  }
                }}
              >
                <RenderMenuItems
                  items={item.items || []}
                  level={1}
                  dir={dir}
                  classes={classes}
                  anchors={anchors}
                  openMenu={openMenu}
                  closeMenu={closeMenu}
                  closeAll={closeAll}
                />
              </Menu>
            </ListItem>
          );
        }

        // Top-level links
        const isCta = item.cta;
        if (item.external || isExternalHref(item.to)) {
          return (
            <ListItem key={item.key} sx={{ p: 0, width: "auto" }}>
              <a
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className={classes?.navLink}
                style={
                  isCta
                    ? {
                        color: isSmallScreen ? "#fff" : "#000",
                        backgroundColor: isSmallScreen ? "#fff" : "var(--main-color)",
                        padding: "0.5em",
                        borderRadius: 8,
                      }
                    : undefined
                }
              >
                <ListItemText
                  sx={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                  primary={item.label}
                />
              </a>
            </ListItem>
          );
        }

        return (
          <ListItem key={item.key} sx={{ p: 0, width: "auto" }}>
            <NavLink
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `${isActive ? classes?.activeLink : classes?.navLink}`
              }
              style={
                isCta
                  ? {
                      color: isSmallScreen ? "#fff" : "#000",
                      backgroundColor: isSmallScreen ? "#fff" : "var(--main-color)",
                      padding: "0.5em",
                      borderRadius: 8,
                    }
                  : undefined
              }
            >
              <ListItemText
                sx={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                primary={item.label}
              />
            </NavLink>
          </ListItem>
        );
      })}
    </List>
  );
}
