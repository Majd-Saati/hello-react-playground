import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

const BestPhoto = () => {
  const { i18n } = useTranslation();
  const winnersData = useSelector(state => state.dataSlice.winners);
  const currentLang = i18n.language;
  
  // Get specific Best Photo winners by ID
  const photoWinnersIds = [11, 18, 19];
  const photoWinners = photoWinnersIds.map(id => 
    winnersData.find(item => item.id === id)
  ).filter(Boolean); // Remove any undefined items

  // Get terms and conditions
  const termsData = winnersData.find(item => 
    item.title === 'Best Photo Description'
  );

  const prizeNames = photoWinners.map(winner => 
    currentLang === 'ar' ? winner.title_bl : winner.title
  );

  // Create descriptions for each position
  const getDescription = (position) => {
    const descriptions = {
      0: { 
        en: "Outstanding photography capturing the essence of camel racing with exceptional artistic vision",
        ar: "تصوير استثنائي يجسد جوهر سباق الهجن برؤية فنية متميزة"
      },
      1: { 
        en: "Remarkable technical excellence in documenting the speed and grace of racing camels", 
        ar: "تميز تقني رائع في توثيق سرعة ورشاقة الهجن المتسابقة"
      },
      2: { 
        en: "Creative composition showcasing the traditional sport with modern photographic techniques",
        ar: "تكوين إبداعي يعرض الرياضة التقليدية بتقنيات التصوير الحديثة"
      }
    };
    return currentLang === 'ar' ? descriptions[position]?.ar : descriptions[position]?.en;
  };

  const winners = photoWinners.map((winner, index) => ({
    name: winner.value && winner.value !== 'by:' ? 
      (currentLang === 'ar' ? winner.value_bl : winner.value) : 
      (currentLang === 'ar' ? 'لم يتم الإعلان بعد' : 'To be announced'),
    description: getDescription(index),
    picture_url: winner.picture_url,
    position: index + 1,
    hasWinner: winner.value && winner.value !== 'by:' && winner.value !== null
  }));

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Best Photo")}
          subTitle={t("Outstanding photography recognition celebrating the art of camel racing documentation")}
        />
      </div>
      
      <AwardTabs prizeNames={prizeNames}>
        <Winners prizeNames={prizeNames} winners={winners} />
        <TermsAndConditions termsData={termsData} currentLang={currentLang} />
      </AwardTabs>
    </Layout>
  )
}

export default BestPhoto