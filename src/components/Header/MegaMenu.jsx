import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaChevronDown, FaChevronRight, FaChevronUp, FaFlagCheckered, FaCalendarAlt, FaMountain, FaUserTie, FaPaw, FaCamera, FaVideo, FaNewspaper, FaLanguage } from 'react-icons/fa';
import { Swords, Camera, Video, Newspaper } from 'lucide-react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import ReactCountryFlag from "react-country-flag";
import classes from './MegaMenu.module.css';

const MegaMenu = ({ menuItems, isSmallScreen, onLanguageChange, onMenuClose }) => {
  const { t } = useTranslation();
  
  // Map of icon names to React Icon components
  const iconMap = {
    Swords,
    Camera,
    Video,
    Newspaper,
    FaFlagCheckered,
    FaCalendarAlt,
    FaMountain,
    FaUserTie,
    FaPaw,
    FaCamera,
    FaVideo,
    FaNewspaper,
    FaLanguage
  };
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const menuRefs = useRef({});

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openMenu && !menuRefs.current[openMenu]?.contains(event.target)) {
        setOpenMenu(null);
        setOpenSubMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenu]);

  const handleMenuClick = (menuKey, event) => {
    event.preventDefault();
    
    if (openMenu === menuKey) {
      setOpenMenu(null);
      setOpenSubMenu(null);
    } else {
      setOpenMenu(menuKey);
      setOpenSubMenu(null);
    }
  };

  const handleSubMenuClick = (subMenuKey, event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpenSubMenu(openSubMenu === subMenuKey ? null : subMenuKey);
  };

  const handleMenuClose = () => {
    setOpenMenu(null);
    setOpenSubMenu(null);
    if (onMenuClose) {
      onMenuClose();
    }
  };

  const handleLinkClick = () => {
    handleMenuClose();
  };

  return (
    <nav className={classes.megaMenu}>
      <ul className={classes.menuList}>
        {menuItems.map((item, index) => {
          const menuKey = `menu-${index}`;
          
          return (
            <li 
              key={index} 
              className={classes.menuItem}
              ref={el => menuRefs.current[menuKey] = el}
            >
              {item.dropdown ? (
                <>
                  <button
                    className={`${classes.menuButton} ${openMenu === menuKey ? classes.active : ''}`}
                    onClick={(e) => handleMenuClick(menuKey, e)}
                    aria-expanded={openMenu === menuKey}
                  >
                    <span>{item.text}</span>
                    {openMenu === menuKey ? (
                      <ChevronUp className={classes.chevron} size={14} />
                    ) : (
                      <ChevronDown className={classes.chevron} size={14} />
                    )}
                  </button>
                  
                  {openMenu === menuKey && (
                    <div 
                      className={classes.megaMenuDropdown}
                    >
                      <div className={classes.megaMenuContent}>
                        <div className={classes.megaMenuGrid}>
                          {item.subItems.map((subItem, subIndex) => {
                            const subMenuKey = `submenu-${index}-${subIndex}`;
                            
                            return (
                              <div key={subIndex} className={classes.megaMenuItem}>
                                {subItem.subItems ? (
                                  <>
                                     <button
                                       className={`${classes.subMenuButton} ${openSubMenu === subMenuKey ? classes.active : ''}`}
                                       onClick={(e) => handleSubMenuClick(subMenuKey, e)}
                                       >
                                         {subItem.isSvg ? (
                                           <img src={subItem.icon} alt="" className={classes.menuIcon} style={{ width: '18px', height: '18px' }} />
                                         ) : (
                                           iconMap[subItem.icon] && React.createElement(iconMap[subItem.icon], { 
                                             className: classes.menuIcon, 
                                             size: 18 
                                           })
                                         )}
                                         <span>{subItem.text}</span>
                                         {openSubMenu === subMenuKey ? (
                                           <ChevronUp className={classes.subChevron} size={12} />
                                         ) : (
                                           <ChevronDown className={classes.subChevron} size={12} />
                                         )}
                                     </button>
                                    {openSubMenu === subMenuKey && (
                                      <div className={classes.subMenuDropdown}>
                                         {subItem.subItems.map((nestedItem, nestedIndex) => (
                                           <NavLink
                                             key={nestedIndex}
                                             to={nestedItem.to}
                                             className={classes.nestedMenuItem}
                                             onClick={handleLinkClick}
                                           >
                                             {nestedItem.isSvg ? (
                                               <img src={nestedItem.icon} alt="" className={classes.menuIcon} style={{ width: '16px', height: '16px' }} />
                                             ) : (
                                               iconMap[nestedItem.icon] && React.createElement(iconMap[nestedItem.icon], { 
                                                 className: classes.menuIcon, 
                                                 size: 16 
                                               })
                                             )}
                                             <span>{nestedItem.text}</span>
                                           </NavLink>
                                         ))}
                                      </div>
                                    )}
                                  </>
                                ) : subItem.isLanguageItem ? (
                                  <button
                                    className={classes.languageMenuItem}
                                    onClick={() => {
                                      onLanguageChange({ code: subItem.code, name: subItem.text, country_code: subItem.country_code });
                                      handleMenuClose();
                                    }}
                                  >
                                    <ReactCountryFlag
                                      countryCode={subItem.country_code}
                                      svg
                                      style={{
                                        width: "1.2em",
                                        height: "1.2em",
                                      }}
                                    />
                                    <span>{subItem.text}</span>
                                  </button>
                                ) : subItem.to ? (
                                  <>
                                     {subItem.to.startsWith('http') ? (
                                       <a
                                         href={subItem.to}
                                         target="_blank"
                                         rel="noopener noreferrer"
                                         className={classes.megaMenuLink}
                                         onClick={handleLinkClick}
                                       >
                                         {subItem.isSvg ? (
                                           <img src={subItem.icon} alt="" className={classes.menuIcon} style={{ width: '18px', height: '18px' }} />
                                         ) : (
                                           iconMap[subItem.icon] && React.createElement(iconMap[subItem.icon], { 
                                             className: classes.menuIcon, 
                                             size: 18 
                                           })
                                         )}
                                         <span>{subItem.text}</span>
                                       </a>
                                     ) : (
                                       <NavLink
                                         to={subItem.to}
                                         className={classes.megaMenuLink}
                                         onClick={handleLinkClick}
                                       >
                                         {subItem.isSvg ? (
                                           <img src={subItem.icon} alt="" className={classes.menuIcon} style={{ width: '18px', height: '18px' }} />
                                         ) : (
                                           iconMap[subItem.icon] && React.createElement(iconMap[subItem.icon], { 
                                             className: classes.menuIcon, 
                                             size: 18 
                                           })
                                         )}
                                         <span>{subItem.text}</span>
                                       </NavLink>
                                      )}
                                   </>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : item.to ? (
                <>
                  {item.to.startsWith('http') ? (
                    <a
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${classes.menuLink} ${item.text === t("Sign In") ? classes.signInButton : ''}`}
                      onClick={handleLinkClick}
                    >
                      {item.text}
                    </a>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `${classes.menuLink} ${isActive ? classes.activeLink : ''} ${item.text === t("Sign In") ? classes.signInButton : ''}`
                      }
                      onClick={handleLinkClick}
                    >
                      {item.text}
                    </NavLink>
                  )}
                </>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MegaMenu;
