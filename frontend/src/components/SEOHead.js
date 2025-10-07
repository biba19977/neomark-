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
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={author} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:site_name" content="NEOMARK AGENCY" />
      <meta property="og:locale" content="fr_FR" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image || defaultImage} />

      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="French" />
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />

      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

      {/* Business Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DigitalMarketingAgency",
          "name": "NEOMARK AGENCY",
          "description": description,
          "url": fullUrl,
          "logo": `${baseUrl}/images/neomark-logo.png`,
          "image": image || defaultImage,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "France",
            "addressCountry": "FR"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+33-X-XX-XX-XX-XX",
            "contactType": "customer service",
            "availableLanguage": "French"
          },
          "sameAs": [
            "https://www.linkedin.com/company/neomark-agency",
            "https://twitter.com/neomarkagency"
          ],
          "areaServed": "FR",
          "serviceType": [
            "Marketing Digital",
            "Automatisation IA",
            "Génération de Leads",
            "SEO",
            "Publicité en ligne",
            "Réseaux sociaux"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEOHead;