import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaChevronDown, FaChevronRight, FaChevronUp } from 'react-icons/fa';
import { Sword, Globe, ChevronDown, ChevronUp } from 'lucide-react';
import ReactCountryFlag from "react-country-flag";
import RegisterInstitutionModal from '../RegisterInstitutionModal/RegisterInstitutionModal';
import classes from './MegaMenu.module.css';

const MegaMenu = ({ menuItems, isSmallScreen, onLanguageChange }) => {
  const { t } = useTranslation();
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [menuPosition, setMenuPosition] = useState({ left: 0 });
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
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
    const rect = event.currentTarget.getBoundingClientRect();
    setMenuPosition({ left: rect.left });
    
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
  };

  const handleRegisterClick = () => {
    setIsRegisterModalOpen(true);
    handleMenuClose();
  };

  return (
    <>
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
                      style={{ left: `${menuPosition.left}px` }}
                    >
                      <div className={classes.megaMenuContent}>
                        <div className={classes.megaMenuGrid}>
                          {item.subItems.map((subItem, subIndex) => {
                            const subMenuKey = `submenu-${index}-${subIndex}`;
                            
                            return (
                              <div key={subIndex} className={classes.megaMenuItem}>
                                {subItem.items ? (
                                  <>
                                    <button
                                      className={`${classes.subMenuButton} ${openSubMenu === subMenuKey ? classes.active : ''}`}
                                      onClick={(e) => handleSubMenuClick(subMenuKey, e)}
                                      >
                                        <i className={`${subItem.icon} ${classes.menuIcon}`}></i>
                                        <span>{subItem.text}</span>
                                        {openSubMenu === subMenuKey ? (
                                          <ChevronUp className={classes.subChevron} size={12} />
                                        ) : (
                                          <ChevronDown className={classes.subChevron} size={12} />
                                        )}
                                    </button>
                                    {openSubMenu === subMenuKey && (
                                      <div className={classes.subMenuDropdown}>
                                        {subItem.items.map((nestedItem, nestedIndex) => (
                                          <NavLink
                                            key={nestedIndex}
                                            to={nestedItem.to}
                                            className={classes.nestedMenuItem}
                                            onClick={handleMenuClose}
                                          >
                                            <i className={`${nestedItem.icon} ${classes.menuIcon}`}></i>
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
                                ) : (
                                  <>
                                     {subItem.to.startsWith('http') ? (
                                       <a
                                         href={subItem.to}
                                         target="_blank"
                                         rel="noopener noreferrer"
                                         className={classes.megaMenuLink}
                                         onClick={handleMenuClose}
                                       >
                                         {subItem.icon === 'lucide-sword' ? (
                                           <Sword className={classes.menuIcon} size={16} />
                                         ) : (
                                           <i className={`${subItem.icon} ${classes.menuIcon}`}></i>
                                         )}
                                         <span>{subItem.text}</span>
                                       </a>
                                     ) : (
                                       <NavLink
                                         to={subItem.to}
                                         className={classes.megaMenuLink}
                                         onClick={handleMenuClose}
                                       >
                                         {subItem.icon === 'lucide-sword' ? (
                                           <Sword className={classes.menuIcon} size={16} />
                                         ) : (
                                           <i className={`${subItem.icon} ${classes.menuIcon}`}></i>
                                         )}
                                         <span>{subItem.text}</span>
                                       </NavLink>
                                     )}
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : item.isButton ? (
                <button
                  className={`${classes.menuButton} ${classes.registerButton}`}
                  onClick={handleRegisterClick}
                >
                  {item.text}
                </button>
              ) : item.to ? (
                <>
                  {item.to.startsWith('http') ? (
                    <a
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${classes.menuLink} ${item.text === t("Sign In") ? classes.signInButton : ''}`}
                    >
                      {item.text}
                    </a>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `${classes.menuLink} ${isActive ? classes.activeLink : ''} ${item.text === t("Sign In") ? classes.signInButton : ''}`
                      }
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
    
    <RegisterInstitutionModal
      open={isRegisterModalOpen}
      onClose={() => setIsRegisterModalOpen(false)}
    />
  </>
);

export default MegaMenu;