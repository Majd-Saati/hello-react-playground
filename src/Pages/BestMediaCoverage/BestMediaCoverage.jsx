import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

const BestMediaCoverage = () => {
  const { i18n } = useTranslation();
  const winnersData = useSelector(state => state.dataSlice.winners);
  const currentLang = i18n.language;
  
  // Get specific Best Social Media Cover winners by ID (13, 14, 15)
  const mediaWinnersIds = [13, 14, 15];
  const mediaWinners = mediaWinnersIds.map(id =>
    winnersData.find(item => item.id === id)
  ).filter(Boolean); // Remove any undefined items

  // Get terms and conditions by ID (21)
  const termsData = winnersData.find(item => item.id === 21);

  const prizeNames = mediaWinners.map(winner => 
    currentLang === 'ar' ? winner.title_bl : winner.title
  );

  // Create descriptions for each position
  const getDescription = (position) => {
    const descriptions = {
      0: {
        en: "Exceptional social media coverage showcasing the excitement and heritage of camel racing",
        ar: "تغطية استثنائية على وسائل التواصل الاجتماعي تُظهر إثارة وتراث سباق الهجن"
      },
      1: {
        en: "Outstanding digital storytelling that brings camel racing to life for online audiences",
        ar: "رواية رقمية متميزة تجعل سباق الهجن حيًا للجماهير الرقمية"
      },
      2: {
        en: "Creative social media content that effectively promotes camel racing culture and traditions",
        ar: "محتوى إبداعي على وسائل التواصل يروج بفعالية لثقافة وتقاليد سباق الهجن"
      }
    };
    return currentLang === 'ar' ? descriptions[position]?.ar : descriptions[position]?.en;
  };

  const winners = mediaWinners.map((winner, index) => ({
    name: winner.value || winner.value_bl ? 
      (currentLang === 'ar' ? winner.value_bl : winner.value) : 
      (currentLang === 'ar' ? 'سيتم الإعلان قريباً' : 'To be announced'),
    description: getDescription(index),
    picture_url: winner.picture_url,
    position: index + 1,
    hasWinner: !!(winner.value || winner.value_bl)
  }));

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Best Media Coverage")}
          subTitle={t("Honoring exceptional journalism and media excellence in camel racing coverage")}
        />
      </div>
      
      <AwardTabs prizeNames={prizeNames}>
        <Winners prizeNames={prizeNames} winners={winners} />
        <TermsAndConditions termsData={termsData} currentLang={currentLang} />
      </AwardTabs>
    </Layout>
  )
}

export default BestMediaCoverage