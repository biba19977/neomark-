import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOHead = ({ 
  title, 
  description, 
  keywords,
  url,
  image,
  type = 'website',
  author = 'NEOMARK AGENCY'
}) => {
  const baseUrl = 'https://neomark-agency.emergent.sh'; // Will be updated based on actual domain
  const fullUrl = url ? `${baseUrl}${url}` : baseUrl;
  const defaultImage = `${baseUrl}/images/neomark-og-image.jpg`; // Default OG image
  
  return (
    <Helmet>
      {/* Balises Title & Meta essentielles */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph pour réseaux sociaux */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={`${siteUrl}${image}`} />
      <meta property="og:site_name" content="Neomark Agency" />
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${image}`} />
      
      {/* Balises techniques */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="fr" />
      <meta name="author" content="Neomark Agency" />
      <link rel="canonical" href={fullUrl} />
      
      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      
      {/* Schema.org pour entreprise locale */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DigitalMarketingService",
          "name": "Neomark Agency",
          "description": description,
          "url": fullUrl,
          "logo": `${siteUrl}/logo.png`,
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+33-1-23-45-67-89",
            "contactType": "Service Client"
          },
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "FR"
          },
          "sameAs": [
            "https://www.linkedin.com/company/neomark-agency",
            "https://www.facebook.com/neomark-agency"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEOHead;