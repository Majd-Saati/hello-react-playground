import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import Layout from "../../Layout/MainLayout";

const TestAboutUs = () => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <Layout>
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        color: 'white',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          🎉 ENHANCED ABOUT US PAGE WORKING! 🎉
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
          The new enhanced page is loading successfully!
        </p>
        <div style={{
          background: 'rgba(255,255,255,0.2)',
          padding: '2rem',
          borderRadius: '20px',
          backdropFilter: 'blur(10px)'
        }}>
          <p style={{ fontSize: '1.2rem' }}>
            This confirms the routing is working.<br/>
            Now I'll add the beautiful enhancements!
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default TestAboutUs;