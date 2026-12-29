import { BRCKN_LOGO_URL, CHURCH_IMAGES, MINISTRY_VIDEOS, SOCIAL_LINKS } from './assets';
import { CONTACT_PLACEHOLDERS, MINISTRY_IDENTITY } from '../data/ministryData';

export const SITE_URL = 'https://brckn.org';
export const SITE_NAME = 'BRCKN Global — Breach Repairers Christ Kingdom Network';
export const DEFAULT_OG_IMAGE = CHURCH_IMAGES.gathering1;

export interface RouteSeoConfig {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath: string;
  robots?: string;
  ogType?: 'website' | 'profile' | 'article';
  ogImage?: string;
  breadcrumbName?: string;
  pageSchemaType?: string;
}

/**
 * Central SEO configuration aligned strictly with the BRCKN Global
 * Master SEO Implementation Specification and verified ministry source records.
 */
export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    title: 'BRCKN Global | Breach Repairers Christ Kingdom Network',
    description:
      "Discover BRCKN Global, Breach Repairers Christ Kingdom Network. Explore the ministry's vision, leadership, apostolic and evangelistic mandate, ministries, programmes, teachings and global mission.",
    keywords:
      'BRCKN Global, Breach Repairers Christ Kingdom Network, BRCKN official website, BRCKN ministry, Christian ministry, apostolic ministry, evangelism and missions, Christian discipleship, Kingdom advancement',
    canonicalPath: '/',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Home',
    pageSchemaType: 'WebPage',
  },
  '/about': {
    title: 'About BRCKN Global | Our Identity, Vision and Mandate',
    description:
      'Learn about Breach Repairers Christ Kingdom Network, its identity, history, vision, mandate, governing principles and ministry structure.',
    keywords:
      'About BRCKN Global, Breach Repairers Christ Kingdom Network history, BRCKN vision, BRCKN CAC registration, Isaiah 58:12 mandate, Revivalist William Opara',
    canonicalPath: '/about',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'About BRCKN',
    pageSchemaType: 'AboutPage',
  },
  '/leadership': {
    title: 'BRCKN Global Leadership | Ministry Leaders and Governance',
    description:
      "Meet the leadership of BRCKN Global and explore the ministry's leadership structure, governance and organisational responsibilities.",
    keywords:
      'BRCKN Global leadership, Revivalist William Opara, BRCKN governance, Board of Trustees, Ministerial Council, territorial coordinators',
    canonicalPath: '/leadership',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering2,
    breadcrumbName: 'Leadership',
    pageSchemaType: 'ProfilePage',
  },
  '/ecclesia': {
    title: 'BRCKN Ecclesia | Worship, Discipleship and Church Ministry',
    description:
      "Explore BRCKN Ecclesia, its role within Breach Repairers Christ Kingdom Network and its contribution to the ministry's spiritual mandate.",
    keywords:
      'BRCKN Ecclesia, intercessory teams, church planting, BRCKN weekly programmes, BRCKN service units, Christian worship and spiritual growth',
    canonicalPath: '/ecclesia',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering2,
    breadcrumbName: 'Ecclesia',
    pageSchemaType: 'WebPage',
  },
  '/education': {
    title: 'BRCKN Education | Christian Education and Ministry Training',
    description:
      'Discover BRCKN Education and its role in Christian learning, discipleship, spiritual development and ministry training.',
    keywords:
      'BRCKN Education, CkED, Foundation School, Christ Labourers Training, CKTI, CKSoM, Christian education and training',
    canonicalPath: '/education',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Education',
    pageSchemaType: 'WebPage',
  },
  '/welfare': {
    title: 'BRCKN Welfare | Christian Compassion and Humanitarian Service',
    description:
      'Learn about BRCKN Welfare and its role in compassionate service, special care, community support and humanitarian ministry.',
    keywords:
      'BRCKN Welfare, CKF International, Christian humanitarian outreach, Heaven on Earth Projects, Lights from The Light, Mercy Outreach',
    canonicalPath: '/welfare',
    robots: 'index, follow',
    ogImage: 'https://i.ibb.co/7tkcJjz9/baby.jpg',
    breadcrumbName: 'Welfare',
    pageSchemaType: 'WebPage',
  },
  '/events': {
    title: 'BRCKN Global Events | Upcoming Programmes and Gatherings',
    description:
      'Discover official BRCKN Global events, ministry programmes, gatherings, conferences and other announced activities.',
    keywords:
      'BRCKN Global events, BRCKN annual programmes, CKRF, 49 Hours Halleluyah, 24 Hours Transformation with Jesus, church conferences',
    canonicalPath: '/events',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering2,
    breadcrumbName: 'Events',
    pageSchemaType: 'CollectionPage',
  },
  '/gallery': {
    title: 'BRCKN Global Gallery | Ministry Activities and Moments',
    description:
      "Explore photographs from BRCKN Global's ministry activities, programmes, gatherings and official events.",
    keywords:
      'BRCKN Global gallery, Breach Repairers photographs, BRCKN worship gatherings, ministry outreach photos',
    canonicalPath: '/gallery',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Gallery',
    pageSchemaType: 'ImageGallery',
  },
  '/testimonies': {
    title: 'BRCKN Global Testimonies | Stories and Experiences',
    description:
      'Explore verified testimonies and personal experiences shared with BRCKN Global.',
    keywords:
      'BRCKN Global testimonies, Christian testimonies, healing testimonies, Breach Repairers stories',
    canonicalPath: '/testimonies',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering2,
    breadcrumbName: 'Testimonies',
    pageSchemaType: 'CollectionPage',
  },
  '/quotes': {
    title: 'BRCKN Global Quotes | Inspirational Messages and Kingdom Wisdom',
    description:
      'Explore inspirational messages, quotations and teachings shared through BRCKN Global.',
    keywords:
      'BRCKN Global quotes, Christian inspirational quotes, Kingdom wisdom, gospel teachings',
    canonicalPath: '/quotes',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Quotes',
    pageSchemaType: 'CollectionPage',
  },
  '/media': {
    title: 'BRCKN Global Media | Messages, Videos and Teachings',
    description:
      'Watch and explore BRCKN Global messages, ministry videos, teachings and other official media.',
    keywords:
      'BRCKN Global media, CK-TV, Christ Kingdom Media, BRCKN sermons, BRCKN teachings, gospel videos',
    canonicalPath: '/media',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Media',
    pageSchemaType: 'CollectionPage',
  },
  '/contact': {
    title: 'Contact BRCKN Global | Official Ministry Enquiries',
    description:
      'Get in touch with BRCKN Global for official ministry enquiries, partnerships, programmes and other communication.',
    keywords:
      'Contact BRCKN Global, Breach Repairers contact, BRCKN Nekede Owerri address, BRCKN partnership accounts, BRCKN giving',
    canonicalPath: '/contact',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering2,
    breadcrumbName: 'Contact',
    pageSchemaType: 'ContactPage',
  },
  '/become-a-member': {
    title: 'Become a Member | BRCKN Global',
    description:
      'Register your interest in joining Breach Repairers Christ Kingdom Network Inc. (BRCKN Global).',
    canonicalPath: '/become-a-member',
    robots: 'noindex, nofollow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Become a Member',
    pageSchemaType: 'WebPage',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | BRCKN Global',
    description:
      'Read the official privacy notice of Breach Repairers Christ Kingdom Network Inc. (BRCKN Global) regarding website enquiries and information handling.',
    canonicalPath: '/privacy-policy',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Privacy Policy',
    pageSchemaType: 'WebPage',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | BRCKN Global',
    description:
      'Review the official terms and conditions governing the use of BRCKN Global (brckn.org) digital platforms and published ministry content.',
    canonicalPath: '/terms-and-conditions',
    robots: 'index, follow',
    ogImage: CHURCH_IMAGES.gathering1,
    breadcrumbName: 'Terms & Conditions',
    pageSchemaType: 'WebPage',
  },
};

export function getRouteSeo(pathname: string): RouteSeoConfig {
  const normalized = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return (
    ROUTE_SEO[normalized] ?? {
      title: 'Page Not Found | BRCKN Global',
      description: 'The requested page could not be found on BRCKN Global (brckn.org).',
      canonicalPath: normalized || '/',
      robots: 'noindex, follow',
      ogImage: DEFAULT_OG_IMAGE,
      breadcrumbName: 'Not Found',
      pageSchemaType: 'WebPage',
    }
  );
}

/**
 * Builds valid, strictly truthful JSON-LD structured data per route.
 * Zero fabricated reviews, ratings, FAQs, event dates, or unverified claims.
 */
export function buildRouteJsonLd(pathname: string): Record<string, unknown> {
  const seo = getRouteSeo(pathname);
  const canonicalUrl = `${SITE_URL}${seo.canonicalPath}`;

  const religiousOrg = {
    '@type': 'ReligiousOrganization',
    '@id': `${SITE_URL}/#organization`,
    name: MINISTRY_IDENTITY.fullName,
    alternateName: ['BRCKN', 'BRCKN Global', 'Breach Repairers Christ Kingdom Network'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${BRCKN_LOGO_URL}`,
    },
    description:
      'Healing men into their uniqueness in Christ as witnesses through apostolic ministry, discipleship, humanitarian service, Christian education, and global Kingdom advancement.',
    foundingDate: '2017-10-27',
    email: CONTACT_PLACEHOLDERS.email,
    telephone: CONTACT_PLACEHOLDERS.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Opposite National primary health care center off bus stop 8 old road Nekede',
      addressLocality: 'Owerri',
      addressRegion: 'Imo State',
      addressCountry: 'NG',
    },
    sameAs: [
      SOCIAL_LINKS.youtube,
      SOCIAL_LINKS.x,
      SOCIAL_LINKS.facebook,
      SOCIAL_LINKS.telegram,
    ],
  };

  const webSite = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: 'BRCKN.ORG',
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };

  const graph: Record<string, unknown>[] = [religiousOrg, webSite];

  if (seo.canonicalPath !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: seo.breadcrumbName || seo.title,
          item: canonicalUrl,
        },
      ],
    });
  }

  graph.push({
    '@type': seo.pageSchemaType || 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  });

  if (seo.canonicalPath === '/leadership') {
    graph.push({
      '@type': 'Person',
      name: 'William Opara',
      alternateName: 'Revivalist William Opara',
      jobTitle: 'Vision Bearer / President',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      sameAs: [
        'https://x.com/william_opara',
        'https://www.tiktok.com/@williamopara613?_r=1&_t=ZS-9CcJHM268Gb',
        'https://www.instagram.com/revivalistwilliamopara?fqnt=anN5MjlkNDVqdnAy',
        'https://www.facebook.com/revivalistwilliamopara',
      ],
    });
  }

  if (seo.canonicalPath === '/media') {
    MINISTRY_VIDEOS.forEach((video) => {
      graph.push({
        '@type': 'VideoObject',
        name: `${video.title} — BRCKN Global`,
        description: video.description,
        thumbnailUrl: video.posterUrl,
        contentUrl: `${SITE_URL}${video.mp4Url}`,
        publisher: { '@id': `${SITE_URL}/#organization` },
      });
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
