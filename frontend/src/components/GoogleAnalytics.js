import React from 'react';
import { Helmet } from 'react-helmet-async';

const GoogleAnalytics = ({ trackingId }) => {
  if (!trackingId) {
    return null;
  }

  return (
    <Helmet>
      {/* Google Analytics 4 (GA4) */}
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${trackingId}`}></script>
      <script>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${trackingId}', {
            page_title: document.title,
            page_location: window.location.href,
            send_page_view: true
          });
        `}
      </script>
      
      {/* Google Search Console Verification - À remplacer par votre code de vérification */}
      <meta name="google-site-verification" content="VOTRE_CODE_DE_VERIFICATION_GSC" />
    </Helmet>
  );
};

export default GoogleAnalytics;