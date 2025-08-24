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
  
  // Filter Best Content Creator winners (1, 2, 3) 
  const creatorWinners = winnersData.filter(item => 
    item.title.includes('Best Content Creator') && !item.title.includes('Description')
  ).sort((a, b) => {
    const aNum = parseInt(a.title.match(/\d+/)?.[0] || '0');
    const bNum = parseInt(b.title.match(/\d+/)?.[0] || '0');
    return aNum - bNum;
  });

  // Get terms and conditions
  const termsData = winnersData.find(item => 
    item.title === 'Best Content Creator Description'
  );

  const prizeNames = creatorWinners.map(winner => 
    currentLang === 'ar' ? winner.title_bl : winner.title
  );

  const winners = creatorWinners
    .filter(winner => winner.value || winner.value_bl) // Only show winners with names
    .map(winner => ({
      name: currentLang === 'ar' ? winner.value_bl : winner.value,
      description: currentLang === 'ar' ? winner.title_bl : winner.title,
      picture_url: winner.picture_url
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