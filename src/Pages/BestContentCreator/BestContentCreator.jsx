import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

const BestContentCreator = () => {
  const { i18n } = useTranslation();
  const winnersData = useSelector(state => state.dataSlice.winners);
  const currentLang = i18n.language;
  
  // Get specific Best Content Creator winners by ID (12, 16, 17)
  const creatorWinnersIds = [12, 16, 17];
  const creatorWinners = creatorWinnersIds.map(id =>
    winnersData.find(item => item.id === id)
  ).filter(Boolean); // Remove any undefined items

  // Get terms and conditions by ID (22)
  const termsData = winnersData.find(item => item.id === 22);

  const prizeNames = creatorWinners.map(winner => 
    currentLang === 'ar' ? winner.title_bl : winner.title
  );

  // Create descriptions for each position
  const getDescription = (position) => {
    const descriptions = {
      0: {
        en: "Outstanding content creation showcasing innovative storytelling in camel racing",
        ar: "إبداع متميز في صناعة المحتوى مع رواية مبتكرة لسباق الهجن"
      },
      1: {
        en: "Exceptional digital content that captures the essence and beauty of camel racing heritage",
        ar: "محتوى رقمي استثنائي يجسد جوهر وجمال تراث سباق الهجن"
      },
      2: {
        en: "Creative content production highlighting the cultural significance of camel racing traditions",
        ar: "إنتاج محتوى إبداعي يبرز الأهمية الثقافية لتقاليد سباق الهجن"
      }
    };
    return currentLang === 'ar' ? descriptions[position]?.ar : descriptions[position]?.en;
  };

  const winners = creatorWinners.map((winner, index) => ({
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
          title={t("Best Content Creator")}
          subTitle={t("Recognizing excellence in digital content creation and camel racing storytelling")}
        />
      </div>
      
      <AwardTabs prizeNames={prizeNames}>
        <Winners prizeNames={prizeNames} winners={winners} />
        <TermsAndConditions termsData={termsData} currentLang={currentLang} />
      </AwardTabs>
    </Layout>
  )
}

export default BestContentCreator