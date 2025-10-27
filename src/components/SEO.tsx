import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
  canonical?: string;
  googleSiteVerification?: string;
  geoPlaceName?: string;
  geoRegion?: string;
}

export const SEO = ({
  title,
  description,
  keywords,
  ogImage,
  ogUrl,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  canonical,
  googleSiteVerification = 'xGMJ1Y4K7ErNAybGCtZ5VtPW-xlyOXfTyHggW6sk1Sc',
  geoPlaceName = 'chennai, Tamilnadu, India',
  geoRegion = 'chennai, India',
}: SEOProps) => {
  const siteTitle = 'VVV Electronics';
  const fullTitle = `${title} | ${siteTitle}`;
  const baseUrl = 'https://www.vvvelectronics.com';
  const canonicalUrl = canonical ? `${baseUrl}${canonical}` : ogUrl || `${baseUrl}`;

  console.log('SEO component rendering with:', { title, description, keywords, canonicalUrl });

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Copyright and Robots */}
      <meta name="Copyright" content="Copyright ©2025 - VVVElectronics" />
      <meta name="robots" content="index, follow, all" />
      <meta name="googlebot" content="index, follow" />
      <meta name="Slurp" content="DOODP" />
      <meta name="YahooSeeker" content="index,follow" />
      <meta name="msnbot" content="index, follow" />
      
      {/* Google Site Verification */}
      <meta name="google-site-verification" content={googleSiteVerification} />
      
      {/* Language and Distribution */}
      <meta httpEquiv="content-language" content="en-us" />
      <meta name="distribution" content="global" />
      <meta name="document-type" content="Public" />
      <meta name="audience" content="all" />
      <meta name="coverage" content="Worldwide" />
      <meta name="rating" content="General" />
      
      {/* Geographic Information */}
      <meta name="geo.placename" content={geoPlaceName} />
      <meta name="geo.region" content={geoRegion} />
      
      {/* Search and Compatibility */}
      <meta name="allow-search" content="yes" />
      <meta name="expires" content="never" />
      <meta httpEquiv="X-UA-Compatible" content="ie=edge" />
      <meta name="author" content="VVV Electronics" />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      {ogUrl && <meta property="og:url" content={ogUrl} />}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteTitle} />

      {/* Twitter Meta Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="utf-8" />

      {/* Google Analytics */}
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-L9VDTGVX2M"></script>
      <script>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-L9VDTGVX2M');
        `}
      </script>
    </Helmet>
  );
}; 