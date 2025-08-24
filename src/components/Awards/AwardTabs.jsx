import React, { useState } from 'react';
import { t } from 'i18next';
import './AwardTabs.css';

const AwardTabs = ({ prizeNames, children }) => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: t('Winners'), content: children[0] },
    { label: t('Terms & Conditions'), content: children[1] }
  ];

  return (
    <div className="award-tabs-container">
      <div className="award-tabs-wrapper">
        {/* Vertical Tabs */}
        <div className="award-tabs-nav">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`award-tab-button ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              <span className="tab-label">{tab.label}</span>
              {index === 0 && (
                <div className="prize-indicators">
                  {prizeNames.map((prize, prizeIndex) => (
                    <div key={prizeIndex} className={`prize-dot prize-${prizeIndex + 1}`}>
                      {prizeIndex + 1}
                    </div>
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="award-tab-content">
          <div className="content-wrapper">
            {tabs[activeTab].content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardTabs;