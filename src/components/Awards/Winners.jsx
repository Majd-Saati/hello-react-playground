import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
import { t } from 'i18next';
import './Winners.css';

const Winners = ({ prizeNames, winners }) => {
  const getIcon = (position) => {
    switch (position) {
      case 0: return <Trophy size={32} />;
      case 1: return <Medal size={32} />;
      case 2: return <Award size={32} />;
      default: return <Award size={32} />;
    }
  };

  const getPositionText = (position) => {
    switch (position) {
      case 0: return t('1st Place');
      case 1: return t('2nd Place');
      case 2: return t('3rd Place');
      default: return `${position + 1}th Place`;
    }
  };

  return (
    <div className="winners-container">
      <div className="winners-header">
        <h2 className="winners-title">🏆 {t('Winners')}</h2>
        <p className="winners-subtitle">{t('Congratulations to our outstanding winners!')}</p>
      </div>
      
      <div className="winners-grid">
        {winners.map((winner, index) => (
          <div key={index} className={`winner-card position-${index + 1} ${!winner.hasWinner ? 'pending' : ''}`}>
            <div className="winner-rank">
              <div className={`rank-icon rank-${index + 1}`}>
                {getIcon(index)}
              </div>
              <span className="rank-text">{getPositionText(index)}</span>
            </div>
            
            <div className="winner-content">
              {winner.picture_url && (
                <div className="winner-image">
                  <img 
                    src={winner.picture_url} 
                    alt={winner.name}
                    className="winner-photo"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
              
              <div className="winner-info">
                <h3 className={`winner-name ${!winner.hasWinner ? 'pending-text' : ''}`}>
                  {winner.name}
                </h3>
                <p className="winner-achievement">{prizeNames[index]}</p>
                {winner.description && (
                  <p className="winner-description">{winner.description}</p>
                )}
              </div>
            </div>
            
            <div className="winner-decoration">
              <div className={`decoration-shape shape-${index + 1}`}></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="winners-footer">
        <p className="congratulations-text">
          {t('Thank you to all participants for making this competition exceptional!')}
        </p>
      </div>
    </div>
  );
};

export default Winners;