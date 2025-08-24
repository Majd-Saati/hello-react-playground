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
  
  // Filter Best Social Media Cover winners (1, 2, 3)
  const mediaWinners = winnersData.filter(item => 
    item.title.includes('Best Social Media Cover') && !item.title.includes('Description')
  ).sort((a, b) => {
    const aNum = parseInt(a.title.match(/\d+/)?.[0] || '0');
    const bNum = parseInt(b.title.match(/\d+/)?.[0] || '0');
    return aNum - bNum;
  });

  // Get terms and conditions
  const termsData = winnersData.find(item => 
    item.title === 'Best Social Media Cover Description'
  );

  const prizeNames = mediaWinners.map(winner => 
    currentLang === 'ar' ? winner.title_bl : winner.title
  );

  const winners = mediaWinners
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