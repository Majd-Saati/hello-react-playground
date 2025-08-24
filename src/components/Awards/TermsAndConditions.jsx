import React from 'react';
import { FileText, CheckCircle, AlertCircle, Calendar } from 'lucide-react';
import { t } from 'i18next';
import './TermsAndConditions.css';

const TermsAndConditions = ({ termsData, currentLang }) => {
  // Use API data if available, otherwise fallback to static content
  const termsContent = termsData ? 
    (currentLang === 'ar' ? termsData.value_bl : termsData.value) : 
    null;

  const terms = [
    {
      icon: <CheckCircle size={24} />,
      title: t("Eligibility Requirements"),
      content: t("All participants must be registered members of the Saudi Camel Racing Federation. Participants must provide valid identification and proof of camel ownership or authorization.")
    },
    {
      icon: <Calendar size={24} />,
      title: t("Competition Period"),
      content: t("The competition runs throughout the official racing season. All submissions and nominations must be made within the specified deadline. Late entries will not be considered.")
    },
    {
      icon: <AlertCircle size={24} />,
      title: t("Judging Criteria"),
      content: t("Winners are selected based on performance metrics, contribution to the sport, and adherence to competition standards. The judging panel's decision is final and binding.")
    },
    {
      icon: <FileText size={24} />,
      title: t("Prize Distribution"),
      content: t("Prizes will be awarded during the official ceremony. Winners must be present to receive their awards or arrange for authorized representation. Unclaimed prizes will be forfeited after 30 days.")
    }
  ];

  return (
    <div className="terms-container">
      <div className="terms-header">
        <div className="header-icon">
          <FileText size={40} />
        </div>
        <h2 className="terms-title">{t('Terms & Conditions')}</h2>
        <p className="terms-subtitle">
          {t('Please read the following terms and conditions carefully before participating in our awards program.')}
        </p>
      </div>

      <div className="terms-content">
        {termsContent ? (
          <div className="api-terms-content">
            <div className="terms-text">
              {termsContent.split('\n').map((line, index) => (
                <p key={index} className="terms-paragraph">
                  {line.trim()}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="terms-grid">
              {terms.map((term, index) => (
                <div key={index} className="term-card">
                  <div className="term-header">
                    <div className="term-icon">
                      {term.icon}
                    </div>
                    <h3 className="term-title">{term.title}</h3>
                  </div>
                  <p className="term-content">{term.content}</p>
                </div>
              ))}
            </div>

            <div className="additional-terms">
              <h3 className="additional-title">{t('Additional Information')}</h3>
              <div className="additional-content">
                <p>
                  {t('By participating in this awards program, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions. The Saudi Camel Racing Federation reserves the right to modify these terms at any time without prior notice.')}
                </p>
                <p>
                  {t('For any questions or clarifications regarding these terms, please contact our administrative office during business hours. We are committed to ensuring a fair and transparent awards process for all participants.')}
                </p>
              </div>
            </div>
          </>
        )}

        <div className="contact-section">
          <div className="contact-info">
            <h4>{t('Contact Information')}</h4>
            <p>{t('Saudi Camel Racing Federation')}</p>
            <p>Email: awards@scrfederation.sa</p>
            <p>Phone: +966 11 123 4567</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;