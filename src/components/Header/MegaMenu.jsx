import React, { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "@mui/icons-material";

const MegaMenu = ({ classes, t, dir = "ltr" }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuPosition, setMenuPosition] = useState({ left: 0, width: 0 });
  const headerRef = useRef(null);

  const menuItems = [
    { key: "home", type: "link", to: "/", label: t("Home") },
    { key: "contact", type: "link", to: "/contact", label: t("Contact") },
    
    {
      key: "track",
      type: "mega",
      label: t("Track Racing"),
      items: [
        {
          key: "track-results",
          to: "/races/results",
          label: t("Races Results"),
          icon: "🏆",
          description: "View latest race results and standings"
        },
        {
          key: "track-program",
          to: "/races/programme",
          label: t("Races Programme"),
          icon: "📅",
          description: "Check upcoming race schedules"
        },
      ],
    },

    {
      key: "awards",
      type: "mega",
      label: t("Season Awards"),
      items: [
        {
          key: "sword-points",
          to: "/races/Sword-of-points",
          label: t("Sword Of Points"),
          icon: "🗡️",
          description: "Season points leaderboard"
        },
        {
          key: "hump-peak",
          type: "submenu",
          label: t("hump peak"),
          icon: "🏔️",
          description: "Hump peak competitions",
          subItems: [
            {
              key: "hump-ranking",
              to: "/races/hump-peak/ranking",
              label: t("Ranking"),
              icon: "📊"
            },
            {
              key: "hump-program",
              to: "/races/hump-peak/programme",
              label: t("Programme"),
              icon: "📋"
            },
          ]
        },
      ],
    },

    {
      key: "scrf",
      type: "mega",
      label: t("Scrf Races"),
      items: [
        {
          key: "scrf-results",
          to: "https://scrf.sa/مسابقة-الاتحاد-السعودي-للهجن/نتائج-السباق",
          label: t("Races Results"),
          icon: "🏆",
          external: true,
          description: "External SCRF race results"
        },
        {
          key: "scrf-program",
          to: "https://scrf.sa/مسابقة-الاتحاد-السعودي-للهجن/برنامج-المسابقة",
          label: t("Races Programme"),
          icon: "📅",
          external: true,
          description: "External SCRF race programme"
        },
      ],
    },

    { key: "news", type: "link", to: "/news", label: t("News") },
    { key: "regs", type: "link", to: "/regulations", label: t("Regulations") },
    { key: "about", type: "link", to: "/about-us", label: t("About Us") },
    
    {
      key: "signin",
      type: "link",
      to: "https://system.scrf.com.sa/camords/r/camel_manager/camel-manager/login?",
      label: t("Sign In"),
      external: true,
      cta: true,
    },
  ];

  const handleMouseEnter = (menuKey, event) => {
    if (menuItems.find(item => item.key === menuKey)?.type === "mega") {
      const rect = event.currentTarget.getBoundingClientRect();
      setMenuPosition({
        left: rect.left,
        width: rect.width
      });
      setActiveMenu(menuKey);
    }
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const renderMegaMenuContent = (items) => {
    return (
      <div className="mega-menu-content">
        <div className="mega-menu-grid">
          {items.map((item) => (
            <div key={item.key} className="mega-menu-item">
              {item.type === "submenu" ? (
                <div className="mega-menu-submenu">
                  <div className="mega-menu-item-header">
                    <span className="mega-menu-icon">{item.icon}</span>
                    <div>
                      <h4 className="mega-menu-item-title">{item.label}</h4>
                      <p className="mega-menu-item-desc">{item.description}</p>
                    </div>
                  </div>
                  <div className="mega-menu-subitems">
                    {item.subItems?.map((subItem) => (
                      <NavLink
                        key={subItem.key}
                        to={subItem.to}
                        className="mega-menu-subitem"
                        onClick={() => setActiveMenu(null)}
                      >
                        <span className="mega-menu-subicon">{subItem.icon}</span>
                        {subItem.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  to={item.to}
                  className="mega-menu-link"
                  onClick={() => setActiveMenu(null)}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className="mega-menu-icon">{item.icon}</span>
                  <div>
                    <h4 className="mega-menu-item-title">{item.label}</h4>
                    <p className="mega-menu-item-desc">{item.description}</p>
                  </div>
                </NavLink>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="mega-menu-container" ref={headerRef}>
      <nav className="mega-menu-nav">
        {menuItems.map((item) => {
          if (item.type === "mega") {
            const isActive = activeMenu === item.key;
            return (
              <div
                key={item.key}
                className="mega-menu-trigger"
                onMouseEnter={(e) => handleMouseEnter(item.key, e)}
                onMouseLeave={handleMouseLeave}
              >
                <button className={`mega-menu-button ${classes?.navLink}`}>
                  {item.label}
                  <ChevronDown 
                    className={`mega-menu-chevron ${isActive ? 'rotated' : ''}`}
                    fontSize="small"
                  />
                </button>
                
                {isActive && (
                  <div 
                    className="mega-menu-dropdown"
                    style={{
                      left: `${menuPosition.left}px`,
                      minWidth: `${Math.max(menuPosition.width, 300)}px`
                    }}
                  >
                    {renderMegaMenuContent(item.items)}
                  </div>
                )}
              </div>
            );
          } else {
            // Regular links
            const isCta = item.cta;
            if (item.external) {
              return (
                <a
                  key={item.key}
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mega-menu-link-item ${classes?.navLink} ${isCta ? 'cta-button' : ''}`}
                >
                  {item.label}
                </a>
              );
            }
            
            return (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `mega-menu-link-item ${isActive ? classes?.activeLink : classes?.navLink} ${isCta ? 'cta-button' : ''}`
                }
              >
                {item.label}
              </NavLink>
            );
          }
        })}
      </nav>
    </div>
  );
};

export default MegaMenu;