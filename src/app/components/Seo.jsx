import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

export default function Seo({ title, description, image, type = 'website', keywords }) {
  const location = useLocation();
  const canonical = `https://www.mermveda.com${location.pathname}`;
  const img = image ? (image.startsWith('http') ? image : `https://www.mermveda.com${image}`) : 'https://www.mermveda.com/og-image.jpg';

  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonical} />

      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={img} />
    </Helmet>
  );
}
