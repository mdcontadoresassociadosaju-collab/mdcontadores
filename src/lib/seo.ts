// Configurações de SEO para o site
export const seoConfig = {
  siteName: "MD Contadores Associados",
  siteUrl: "https://mdcontadores.com.br",
  defaultTitle: "Contabilidade para MEI e Pequenas Empresas | MD Contadores Associados",
  defaultDescription: "Contabilidade completa para MEI e pequenas empresas. Abertura de empresa, planejamento tributário, folha de pagamento. Diagnóstico gratuito em 24h. Economize até 40% em impostos!",
  keywords: [
    "contabilidade",
    "MEI",
    "pequenas empresas",
    "abertura de empresa",
    "planejamento tributário",
    "folha de pagamento",
    "consultoria contábil",
    "escrituração fiscal",
    "impostos",
    "economia tributária",
    "contador",
    "escritório contábil",
    "SPED",
    "obrigações acessórias",
    "regime tributário",
    "microempresa",
    "empresa individual"
  ],
  social: {
    twitter: "@mdcontadores",
    facebook: "mdcontadores",
    instagram: "mdcontadores",
    whatsapp: "+5579999799084"
  },
  contact: {
    phone: "+55 79 99997-99084",
    email: "contato@mdcontadores.com.br",
    address: "Aracaju, SE, Brasil"
  }
};

// Função para gerar meta tags dinâmicas
export const generateMetaTags = (pageTitle?: string, pageDescription?: string, pageKeywords?: string[]) => {
  const title = pageTitle ? `${pageTitle} | ${seoConfig.siteName}` : seoConfig.defaultTitle;
  const description = pageDescription || seoConfig.defaultDescription;
  const keywords = pageKeywords ? [...seoConfig.keywords, ...pageKeywords] : seoConfig.keywords;

  return {
    title,
    description,
    keywords: keywords.join(", "),
    openGraph: {
      title,
      description,
      url: seoConfig.siteUrl,
      siteName: seoConfig.siteName,
      locale: "pt_BR",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      site: seoConfig.social.twitter,
      title,
      description
    }
  };
};

// Schema.org para dados estruturados
export const generateStructuredData = (type: "AccountingService" | "Organization" = "AccountingService") => {
  const baseData = {
    "@context": "https://schema.org",
    "@type": type,
    "name": seoConfig.siteName,
    "url": seoConfig.siteUrl,
    "telephone": seoConfig.contact.phone,
    "email": seoConfig.contact.email,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR",
      "addressRegion": "Sergipe",
      "addressLocality": "Aracaju"
    },
    "areaServed": {
      "@type": "Country",
      "name": "Brasil"
    }
  };

  if (type === "AccountingService") {
    return {
      ...baseData,
      "description": seoConfig.defaultDescription,
      "serviceType": [
        "Contabilidade para MEI",
        "Contabilidade para Pequenas Empresas",
        "Abertura de Empresa",
        "Planejamento Tributário",
        "Folha de Pagamento",
        "Escrituração Fiscal"
      ],
      "offers": {
        "@type": "Offer",
        "description": "Diagnóstico gratuito em 24h",
        "price": "0",
        "priceCurrency": "BRL"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "500"
      },
      "sameAs": [
        `https://www.instagram.com/${seoConfig.social.instagram}`,
        `https://www.facebook.com/${seoConfig.social.facebook}`,
        `https://wa.me/${seoConfig.contact.phone.replace(/\D/g, '')}`
      ]
    };
  }

  return baseData;
};
