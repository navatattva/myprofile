export type Locale = 'en' | 'id';

export type ProjectCategory =
  | 'all'
  | 'live'
  | 'private'
  | 'backend-api'
  | 'fullstack-ai'
  | 'gis-data';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: LocalizedText;
  company: string;
  period: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  summary: LocalizedText;
  architecture: LocalizedList;
  integrations: string[];
  stack: string[];
  liveUrl?: string;
}

export interface LiveProjectItem {
  id: string;
  index: string;
  domain: string;
  url: string;
  stack: string[];
  note: LocalizedText;
}

export interface PrivateProjectItem {
  id: string;
  index: string;
  name: LocalizedText;
  client: string;
  stack: string[];
  scope: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: LocalizedText;
  location: string;
  highlights: LocalizedList;
  stack: string[];
}

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  items: string[];
}

export const PROFILE_CONTACT = {
  name: 'Denny Danuwijaya',
  headline: {
    en: 'Software Developer · Technical Lead · Backend & Full-Stack Engineering',
    id: 'Software Developer · Technical Lead · Backend & Full-Stack Engineering',
  },
  location: 'Central Jakarta, Indonesia',
  email: 'danudenny@gmail.com',
  phone: '08975780504',
  phoneHref: 'tel:+628975780504',
  whatsappUrl: 'https://wa.me/628975780504',
  whatsappLabel: 'wa.me/628975780504',
  linkedinLabel: 'linkedin.com/in/ddanu',
  linkedinUrl: 'https://linkedin.com/in/ddanu',
  githubLabel: 'github.com/danudenny',
  githubUrl: 'https://github.com/danudenny',
  devtoUsername: 'danudenny',
  devtoLabel: 'dev.to/danudenny',
  devtoUrl: 'https://dev.to/danudenny',
  cvUrl: '/assets/aistudio/Denny_Danuwijaya_CV_ATS_c1b4cc79.pdf',
  cvFilename: 'Denny_Danuwijaya_CV_ATS.pdf',
};

export const PROFILE_SUMMARY: LocalizedText = {
  en: 'Software Developer and Technical Lead with 10+ years of experience building backend services, REST APIs, web applications, GIS platforms, data pipelines, and ecommerce systems. Experienced with Node.js, NestJS, FastAPI, Laravel, React, Vue, PostgreSQL, MongoDB, AWS, geospatial tooling, vector databases, third-party integrations, and production support.',
  id: 'Software Developer dan Technical Lead dengan pengalaman lebih dari 10 tahun membangun layanan backend, REST API, aplikasi web, platform GIS, pipeline data, dan sistem e-commerce. Berpengalaman dengan Node.js, NestJS, FastAPI, Laravel, React, Vue, PostgreSQL, MongoDB, AWS, perangkat geospasial, vector database, integrasi pihak ketiga, serta dukungan operasional produksi.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stylo-virtual-try-on-commerce',
    index: '01',
    title: {
      en: 'E-Commerce, Virtual Try-On & Fulfillment Suite',
      id: 'Suite E-Commerce, Virtual Try-On & Operasional Fulfillment',
    },
    company: 'Stylo',
    period: 'Nov 2025 — Present',
    category: 'fullstack-ai',
    categoryLabel: {
      en: 'Full-Stack & AI',
      id: 'Full-Stack & AI',
    },
    summary: {
      en: 'End-to-end commerce and operations architecture covering web ecommerce, warehouse management (WMS), darkstore management, supplier management, Qdrant vector search, Virtual Try-On AI, payment gateway, and logistics integrations.',
      id: 'Arsitektur e-commerce dan operasional menyeluruh mencakup web e-commerce, warehouse management system (WMS), darkstore management, supplier management, pencarian vektor Qdrant, AI Virtual Try-On, serta integrasi payment gateway dan logistik.',
    },
    architecture: {
      en: [
        'Architected backend, frontend, and mobile systems using Node.js, React.js, PostgreSQL, MongoDB, Qdrant, and AWS.',
        'Built core operational systems including Web E-Commerce, Warehouse Management System (WMS), Darkstore Management System, and Supplier Management System.',
        'Implemented embedding generation and semantic vector-search pipelines backed by Qdrant alongside a Virtual Try-On API, FashnAI, and DeepSeek LLM.',
        'Integrated payment gateway (DOKU Direct API), logistics providers, and customer messaging via WhatsApp Meta API.',
      ],
      id: [
        'Merancang arsitektur sistem backend, frontend, dan mobile menggunakan Node.js, React.js, PostgreSQL, MongoDB, Qdrant, dan layanan AWS.',
        'Membangun sistem inti operasional meliputi Web E-Commerce, Warehouse Management System (WMS), Darkstore Management System, dan Supplier Management System.',
        'Mengimplementasikan pipeline embedding dan pencarian vektor Qdrant bersama Virtual Try-On API, FashnAI, serta DeepSeek LLM.',
        'Mengintegrasikan payment gateway (DOKU Direct API), layanan logistik, dan komunikasi pelanggan melalui WhatsApp Meta API.',
      ],
    },
    integrations: ['DOKU Direct API', 'Logistics Integration', 'FashnAI', 'DeepSeek LLM', 'WhatsApp Meta API'],
    stack: ['MERN', 'Node.js', 'React.js', 'PostgreSQL', 'MongoDB', 'Qdrant', 'AWS'],
    liveUrl: 'https://stylo.co.id',
  },
  {
    id: 'koltiva-geospatial-supply-chain',
    index: '02',
    title: {
      en: 'Geospatial Supply-Chain & Farmer GIS Platform',
      id: 'Platform GIS Petani & Rantai Pasok Geospasial',
    },
    company: 'Koltiva',
    period: 'Oct 2023 — Nov 2025',
    category: 'gis-data',
    categoryLabel: {
      en: 'GIS & Data Pipeline',
      id: 'GIS & Pipeline Data',
    },
    summary: {
      en: 'Web GIS mapping, geospatial analytics APIs, supply-chain backend services, automated ETL pipelines, and a spatial data detection, validation, and auto-correction pipeline for EUDR preparation.',
      id: 'Pemetaan Web GIS, API analitik geospasial, layanan backend rantai pasok, pipeline ETL otomatis, serta pipeline deteksi, validasi, dan koreksi otomatis data spasial untuk persiapan kepatuhan EUDR.',
    },
    architecture: {
      en: [
        'Built an automated spatial data detection, validation, and auto-correction pipeline to prepare compliant datasets for EUDR.',
        'Managed spatial datasets compiled from survey notes, GPS logs, and satellite imagery for farmers and demonstration plots.',
        'Built high-throughput geospatial analytics REST APIs using Python FastAPI, GeoPandas, Shapely, and Rasterio.',
        'Developed supply-chain REST services with PHP Laravel and web GIS layers via GeoServer.',
        'Engineered Apache Airflow ETL pipelines syncing MySQL and PostgreSQL into AWS Redshift.',
      ],
      id: [
        'Membangun pipeline deteksi, validasi, dan koreksi otomatis data spasial untuk menyiapkan dataset yang sesuai kebutuhan EUDR.',
        'Mengelola dataset spasial dari catatan survei, log GPS, dan citra satelit untuk pemetaan petani serta lahan percontohan.',
        'Membangun REST API analitik geospasial menggunakan Python FastAPI, GeoPandas, Shapely, dan Rasterio.',
        'Mengembangkan layanan REST rantai pasok dengan PHP Laravel dan layer Web GIS melalui GeoServer.',
        'Merancang pipeline ETL Apache Airflow yang menyinkronkan MySQL dan PostgreSQL ke AWS Redshift.',
      ],
    },
    integrations: ['GeoServer', 'Satellite Imagery', 'GPS Logs', 'EUDR Compliance'],
    stack: ['Python', 'FastAPI', 'PHP Laravel', 'GeoPandas', 'Shapely', 'Rasterio', 'Apache Airflow', 'AWS Redshift', 'EUDR'],
  },
  {
    id: 'yummykitchen-commerce-api',
    index: '03',
    title: {
      en: 'Yummykitchen Commerce REST API',
      id: 'REST API E-Commerce Yummykitchen',
    },
    company: 'Yummy Corp',
    period: 'Jan 2023 — Sep 2023',
    category: 'backend-api',
    categoryLabel: {
      en: 'Backend & API',
      id: 'Backend & API',
    },
    summary: {
      en: 'Production NestJS REST API powering shop.yummykitchen.com with asynchronous microservice communication over Google Pub/Sub and structured release engineering.',
      id: 'REST API produksi berbasis NestJS untuk shop.yummykitchen.com dengan komunikasi microservice asinkron melalui Google Pub/Sub dan pengelolaan rilis terstruktur.',
    },
    architecture: {
      en: [
        'Built and maintained core ecommerce REST API endpoints for shop.yummykitchen.com in NestJS.',
        'Integrated distributed microservices via Google Pub/Sub event messaging.',
        'Managed staging and production releases, defect triage, manual verification, and Jira delivery workflows.',
      ],
      id: [
        'Membangun dan memelihara endpoint REST API e-commerce utama untuk shop.yummykitchen.com menggunakan NestJS.',
        'Mengintegrasikan layanan microservice terdistribusi melalui pesan event Google Pub/Sub.',
        'Mengelola rilis staging dan produksi, perbaikan bug, pengujian manual, serta alur pengiriman tugas melalui Jira.',
      ],
    },
    integrations: ['Google Pub/Sub', 'Jira'],
    stack: ['NestJS', 'TypeScript', 'Node.js', 'Google Pub/Sub', 'REST API'],
    liveUrl: 'https://shop.yummykitchen.com',
  },
  {
    id: 'sicepat-petty-cash-gateway',
    index: '04',
    title: {
      en: 'Petty-Cash API, Gateway & Reporting Service',
      id: 'API Petty-Cash, Gateway & Layanan Pelaporan',
    },
    company: 'SiCepat Ekspres Indonesia',
    period: 'Sep 2020 — Nov 2022',
    category: 'backend-api',
    categoryLabel: {
      en: 'Backend & API',
      id: 'Backend & API',
    },
    summary: {
      en: 'Internal financial petty-cash backend built in NestJS, unified behind KrakenD API Gateway, integrated with Sunfish HR and Odoo ERP, and paired with a Golang reporting service.',
      id: 'Backend keuangan internal petty-cash berbasis NestJS yang terhubung melalui KrakenD API Gateway, terintegrasi dengan Sunfish HR serta Odoo ERP, dan dilengkapi layanan pelaporan Golang.',
    },
    architecture: {
      en: [
        'Built a NestJS monolithic REST API supporting corporate petty-cash operations.',
        'Integrated enterprise third-party platforms including Sunfish and Odoo.',
        'Configured and integrated KrakenD API Gateway routing for service aggregation.',
        'Developed a standalone Golang service dedicated to reporting data workflows and production monitoring.',
      ],
      id: [
        'Membangun REST API monolitik NestJS untuk operasional petty-cash perusahaan.',
        'Mengintegrasikan sistem pihak ketiga termasuk Sunfish dan Odoo.',
        'Mengonfigurasi dan mengintegrasikan KrakenD API Gateway untuk agregasi layanan.',
        'Mengembangkan layanan Golang khusus untuk pemrosesan data pelaporan dan pemantauan isu produksi.',
      ],
    },
    integrations: ['Sunfish', 'Odoo', 'KrakenD API Gateway'],
    stack: ['NestJS', 'Golang', 'TypeScript', 'KrakenD', 'REST API'],
  },
  {
    id: 'imani-iot-monitoring-suite',
    index: '05',
    title: {
      en: 'IoT Monitoring & Enterprise Web Suite',
      id: 'Sistem Pemantauan IoT & Aplikasi Web Enterprise',
    },
    company: 'PT Imani Prima',
    period: 'Sep 2017 — Sep 2020',
    category: 'fullstack-ai',
    categoryLabel: {
      en: 'Full-Stack & IoT',
      id: 'Full-Stack & IoT',
    },
    summary: {
      en: 'Full-stack modernization of an IoT monitoring web platform using GraphQL, Node.js, Prisma, PostgreSQL, and Angular 5, alongside Laravel marketplaces, EIA licensing, and Magento commerce.',
      id: 'Modernisasi full-stack aplikasi web pemantauan IoT menggunakan GraphQL, Node.js, Prisma, PostgreSQL, dan Angular 5, beserta marketplace Laravel, sistem perizinan EIA, dan e-commerce Magento.',
    },
    architecture: {
      en: [
        'Rebuilt an IoT monitoring web application with GraphQL, Node.js, Prisma, PostgreSQL, Angular 5, and Bootstrap.',
        'Engineered an advertising marketplace with Laravel 7 and an EIA licensing system with Laravel 8 and Vue.js.',
        'Delivered ecommerce storefronts with Magento CMS and web apps using PHP CodeIgniter and MySQL.',
      ],
      id: [
        'Membangun ulang aplikasi web pemantauan IoT dengan GraphQL, Node.js, Prisma, PostgreSQL, Angular 5, dan Bootstrap.',
        'Mengembangkan marketplace periklanan dengan Laravel 7 dan sistem perizinan EIA dengan Laravel 8 serta Vue.js.',
        'Membangun aplikasi e-commerce dengan Magento CMS serta aplikasi web berbasis PHP CodeIgniter dan MySQL.',
      ],
    },
    integrations: ['Magento CMS', 'GraphQL'],
    stack: ['Node.js', 'GraphQL', 'Prisma', 'PostgreSQL', 'Angular 5', 'Laravel', 'Vue.js', 'CodeIgniter'],
  },
  {
    id: 'ekomoditi-gis-erp',
    index: '06',
    title: {
      en: 'Web-Based GIS & Custom ERP System',
      id: 'Sistem Web GIS & ERP Kustom',
    },
    company: 'PT eKomoditi Solutions Indonesia',
    period: 'Apr 2017 — Sep 2017',
    category: 'gis-data',
    categoryLabel: {
      en: 'GIS & Web App',
      id: 'GIS & Aplikasi Web',
    },
    summary: {
      en: 'Interactive browser-based geospatial visualization platform paired with a custom native PHP enterprise resource planning application.',
      id: 'Platform visualisasi geospasial interaktif berbasis browser yang dipadukan dengan sistem enterprise resource planning menggunakan PHP native.',
    },
    architecture: {
      en: [
        'Built an interactive web-based GIS interface using Leaflet.js, Bootstrap, and PHP CodeIgniter.',
        'Developed a custom ERP system in native PHP to handle internal operational workflows.',
      ],
      id: [
        'Membangun antarmuka Web GIS interaktif menggunakan Leaflet.js, Bootstrap, dan PHP CodeIgniter.',
        'Mengembangkan sistem ERP kustom dengan PHP native untuk kebutuhan operasional internal.',
      ],
    },
    integrations: ['Leaflet.js'],
    stack: ['Leaflet.js', 'PHP', 'CodeIgniter', 'Bootstrap'],
  },
  {
    id: 'balikpapan-spatial-portal',
    index: '07',
    title: {
      en: 'Balikpapan City Spatial Information System',
      id: 'Sistem Informasi Spasial Kota Balikpapan',
    },
    company: 'CV Aecon Consultant',
    period: 'Jul 2016 — Oct 2016',
    category: 'gis-data',
    categoryLabel: {
      en: 'GIS & Urban Planning',
      id: 'GIS & Tata Ruang',
    },
    summary: {
      en: 'Municipal spatial information system website built for the City of Balikpapan to organize and publish geographic planning layers.',
      id: 'Situs web sistem informasi spasial perkotaan untuk Pemerintah Kota Balikpapan guna menyajikan data pemetaan wilayah.',
    },
    architecture: {
      en: [
        'Designed and implemented a spatial information system website tailored for municipal geographic data in Balikpapan.',
      ],
      id: [
        'Merancang dan mengimplementasikan situs web sistem informasi spasial untuk penyajian data geografis Kota Balikpapan.',
      ],
    },
    integrations: ['Spatial Web Mapping'],
    stack: ['GIS', 'Web Mapping', 'Spatial Data'],
  },
];

export const LIVE_PROJECTS: LiveProjectItem[] = [
  {
    id: 'live-dsalaw',
    index: '01',
    domain: 'dsalaw.id',
    url: 'https://dsalaw.id',
    stack: ['Next.js'],
    note: {
      en: 'Law firm web platform built with Next.js',
      id: 'Situs web firma hukum dibangun dengan Next.js',
    },
  },
  {
    id: 'live-lintasprimaperkasa',
    index: '02',
    domain: 'lintasprimaperkasa.id',
    url: 'https://lintasprimaperkasa.id',
    stack: ['React.js'],
    note: {
      en: 'Corporate web application built with React.js',
      id: 'Aplikasi web korporat dibangun dengan React.js',
    },
  },
  {
    id: 'live-stylo',
    index: '03',
    domain: 'stylo.co.id',
    url: 'https://stylo.co.id',
    stack: ['MERN'],
    note: {
      en: 'Web ecommerce, virtual try-on & fulfillment commerce platform (MERN stack)',
      id: 'Platform web e-commerce, virtual try-on & operasional fulfillment (MERN stack)',
    },
  },
  {
    id: 'live-bksdasumsel',
    index: '04',
    domain: 'bksdasumsel.ksdae.kehutanan.go.id',
    url: 'https://bksdasumsel.ksdae.kehutanan.go.id',
    stack: ['Nuxt.js', 'PostgreSQL'],
    note: {
      en: 'Conservation agency portal backed by Nuxt.js and PostgreSQL',
      id: 'Portal resmi BKSDA Sumsel berbasis Nuxt.js dan PostgreSQL',
    },
  },
  {
    id: 'live-deforsight',
    index: '05',
    domain: 'deforsight.web.id',
    url: 'https://deforsight.web.id',
    stack: ['FastAPI', 'PostgreSQL', 'React.js', 'TypeScript'],
    note: {
      en: 'Full-stack web platform with FastAPI, PostgreSQL, React.js & TypeScript',
      id: 'Platform web full-stack dengan FastAPI, PostgreSQL, React.js & TypeScript',
    },
  },
  {
    id: 'live-sunarloji',
    index: '06',
    domain: 'sunarloji.com',
    url: 'https://sunarloji.com',
    stack: ['Shopify'],
    note: {
      en: 'Online watch storefront built on Shopify',
      id: 'Toko e-commerce jam tangan dibangun di atas Shopify',
    },
  },
  {
    id: 'live-navatattva',
    index: '07',
    domain: 'navatattva.web.id',
    url: 'https://navatattva.web.id',
    stack: ['Astro'],
    note: {
      en: 'Editorial static/hybrid web platform built with Astro',
      id: 'Situs web cepat bergaya editorial dibangun dengan Astro',
    },
  },
  {
    id: 'live-syrika',
    index: '08',
    domain: 'syrika.com',
    url: 'https://syrika.com',
    stack: ['React.js'],
    note: {
      en: 'Web application built with React.js',
      id: 'Aplikasi web dibangun dengan React.js',
    },
  },
];

export const PRIVATE_PROJECTS: PrivateProjectItem[] = [
  {
    id: 'priv-simtaru-belitung',
    index: '01',
    name: {
      en: 'SIMTARU (Spatial Planning Information System)',
      id: 'SIMTARU (Sistem Informasi Tata Ruang)',
    },
    client: 'Kabupaten Belitung',
    stack: ['Laravel', 'Vue.js'],
    scope: {
      en: 'Regional spatial planning information system for Belitung Regency',
      id: 'Sistem informasi tata ruang wilayah untuk Pemerintah Kabupaten Belitung',
    },
  },
  {
    id: 'priv-geoportal-banyuasin',
    index: '02',
    name: {
      en: 'Geoportal Kabupaten Banyuasin',
      id: 'Geoportal Kabupaten Banyuasin',
    },
    client: 'Kabupaten Banyuasin',
    stack: ['Laravel', 'Vue.js'],
    scope: {
      en: 'Regional geospatial data portal for Banyuasin Regency',
      id: 'Portal data geospasial daerah untuk Pemerintah Kabupaten Banyuasin',
    },
  },
  {
    id: 'priv-unnes-asset',
    index: '03',
    name: {
      en: 'Asset Management Information System',
      id: 'Sistem Informasi Manajemen Aset',
    },
    client: 'Universitas Negeri Semarang',
    stack: ['VB6'],
    scope: {
      en: 'Desktop asset inventory and management application built in Visual Basic 6',
      id: 'Aplikasi desktop inventaris dan manajemen aset kampus menggunakan VB6',
    },
  },
  {
    id: 'priv-jaklingko-driver',
    index: '04',
    name: {
      en: 'Driver Management Information System',
      id: 'Sistem Informasi Manajemen Driver',
    },
    client: 'JakLingko',
    stack: ['NestJS', 'React.js', 'PostgreSQL'],
    scope: {
      en: 'Transit driver operations and scheduling platform with NestJS, React.js & PostgreSQL',
      id: 'Platform operasional dan manajemen driver transportasi berbasis NestJS, React.js & PostgreSQL',
    },
  },
  {
    id: 'priv-wika-ikon-travel',
    index: '05',
    name: {
      en: 'Business Travel Information System',
      id: 'Sistem Informasi Perjalanan Dinas',
    },
    client: 'WIKA Ikon',
    stack: ['Laravel', 'Angular 12'],
    scope: {
      en: 'Enterprise business travel workflow and approval system using Laravel & Angular 12',
      id: 'Sistem pengajuan dan manajemen perjalanan dinas perusahaan menggunakan Laravel & Angular 12',
    },
  },
  {
    id: 'priv-kemenpora-ranking',
    index: '06',
    name: {
      en: 'Innovation Competition Ranking System',
      id: 'Sistem Informasi Ranking Lomba Inovasi',
    },
    client: 'Kemenpora',
    stack: ['Laravel'],
    scope: {
      en: 'Competition scoring and ranking information system for the Ministry of Youth and Sports',
      id: 'Sistem penilaian dan pemeringkatan lomba inovasi di lingkungan Kemenpora',
    },
  },
  {
    id: 'priv-amdalnet-v1',
    index: '07',
    name: {
      en: 'AMDALNET v1 (Environmental Impact Licensing)',
      id: 'AMDALNET v1 (Sistem Perizinan Lingkungan)',
    },
    client: 'Kementerian Lingkungan Hidup',
    stack: ['Laravel', 'Vue.js'],
    scope: {
      en: 'National environmental impact assessment (AMDAL) licensing platform v1',
      id: 'Platform nasional sistem informasi dokumen dan perizinan lingkungan AMDALNET v1',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'stylo',
    company: 'Stylo',
    role: 'Technical Lead',
    period: { en: 'Nov 2025 — Present', id: 'Nov 2025 — Sekarang' },
    location: 'Jakarta, Indonesia',
    highlights: {
      en: [
        'Architect backend, frontend, and mobile systems using Node.js, React.js, PostgreSQL, MongoDB, Qdrant, and AWS services.',
        'Built Web E-Commerce, Warehouse Management System (WMS), Darkstore Management System, and Supplier Management System.',
        'Create scalable REST APIs with Node.js and build embedding/vector-search systems with Qdrant.',
        'Integrate payment gateway (DOKU Direct API), logistics providers, FashnAI, DeepSeek LLM, and WhatsApp Meta API.',
        'Build and integrate a Virtual Try-On API for ecommerce applications.',
      ],
      id: [
        'Merancang arsitektur backend, frontend, dan mobile menggunakan Node.js, React.js, PostgreSQL, MongoDB, Qdrant, dan layanan AWS.',
        'Membangun Web E-Commerce, Warehouse Management System (WMS), Darkstore Management System, dan Supplier Management System.',
        'Membuat REST API skalabel dengan Node.js serta membangun sistem embedding dan pencarian vektor menggunakan Qdrant.',
        'Mengintegrasikan payment gateway (DOKU Direct API), layanan logistik, FashnAI, DeepSeek LLM, dan WhatsApp Meta API.',
        'Membangun dan mengintegrasikan Virtual Try-On API untuk aplikasi e-commerce.',
      ],
    },
    stack: ['Node.js', 'React.js', 'PostgreSQL', 'MongoDB', 'Qdrant', 'AWS', 'DOKU', 'Logistics', 'FashnAI', 'DeepSeek LLM'],
  },
  {
    id: 'koltiva',
    company: 'Koltiva',
    role: 'Full-Stack Developer (GEO)',
    period: { en: 'Oct 2023 — Nov 2025', id: 'Okt 2023 — Nov 2025' },
    location: 'South Jakarta, Indonesia',
    highlights: {
      en: [
        'Built a spatial data detection, validation, and auto-correction pipeline for EUDR preparation.',
        'Created and managed spatial data from survey notes, GPS logs, satellite imagery, and other sources.',
        'Developed and maintained GIS maps for farmers, demonstration plots, and related locations; analyzed spatial data to support decisions.',
        'Built REST APIs with Python FastAPI for geospatial analytics and PHP Laravel for supply-chain applications.',
        'Developed web GIS applications with GeoServer, GeoPandas, Shapely, and Rasterio.',
        'Created Apache Airflow ETL pipelines between MySQL/PostgreSQL and AWS Redshift.',
      ],
      id: [
        'Membangun pipeline deteksi, validasi, dan koreksi otomatis data spasial untuk persiapan EUDR.',
        'Membuat dan mengelola data spasial dari catatan survei, log GPS, citra satelit, dan sumber lainnya.',
        'Mengembangkan serta memelihara peta GIS untuk petani, lahan percontohan, dan lokasi terkait; menganalisis data spasial untuk mendukung keputusan.',
        'Membangun REST API dengan Python FastAPI untuk analitik geospasial dan PHP Laravel untuk aplikasi rantai pasok.',
        'Mengembangkan aplikasi Web GIS menggunakan GeoServer, GeoPandas, Shapely, dan Rasterio.',
        'Membuat pipeline ETL Apache Airflow antara MySQL/PostgreSQL dan AWS Redshift.',
      ],
    },
    stack: ['FastAPI', 'Laravel', 'GeoServer', 'GeoPandas', 'Shapely', 'Rasterio', 'Apache Airflow', 'AWS Redshift', 'EUDR'],
  },
  {
    id: 'yummy-corp',
    company: 'Yummy Corp',
    role: 'API Engineer',
    period: { en: 'Jan 2023 — Sep 2023', id: 'Jan 2023 — Sep 2023' },
    location: 'Tangerang, Indonesia',
    highlights: {
      en: [
        'Built the REST API for shop.yummykitchen.com using NestJS.',
        'Integrated microservices with Google Pub/Sub and supported staging and production releases.',
        'Monitored production issues, fixed staging and production defects, performed manual testing, and released changes to production.',
        'Managed delivery tasks through Jira.',
      ],
      id: [
        'Membangun REST API untuk shop.yummykitchen.com menggunakan NestJS.',
        'Mengintegrasikan microservice dengan Google Pub/Sub serta mendukung rilis staging dan produksi.',
        'Memantau isu produksi, memperbaiki bug pada tahap staging dan produksi, melakukan pengujian manual, serta merilis pembaruan ke produksi.',
        'Mengelola alur pengerjaan tim melalui Jira.',
      ],
    },
    stack: ['NestJS', 'Node.js', 'TypeScript', 'Google Pub/Sub', 'Jira'],
  },
  {
    id: 'sicepat',
    company: 'SiCepat Ekspres Indonesia',
    role: 'Senior Backend Engineer',
    period: { en: 'Sep 2020 — Nov 2022', id: 'Sep 2020 — Nov 2022' },
    location: 'Central Jakarta, Indonesia',
    highlights: {
      en: [
        'Built a NestJS monolithic REST API for a petty-cash program.',
        'Integrated third-party systems including Sunfish and Odoo, and integrated KrakenD API Gateway.',
        'Created a Golang service for reporting data and supported manual testing and production issue monitoring.',
      ],
      id: [
        'Membangun REST API monolitik NestJS untuk program petty-cash perusahaan.',
        'Mengintegrasikan sistem pihak ketiga seperti Sunfish dan Odoo serta mengintegrasikan KrakenD API Gateway.',
        'Membuat layanan Golang untuk data pelaporan serta mendukung pengujian manual dan pemantauan isu produksi.',
      ],
    },
    stack: ['NestJS', 'Golang', 'KrakenD API Gateway', 'Sunfish', 'Odoo'],
  },
  {
    id: 'imani-prima',
    company: 'PT Imani Prima',
    role: 'Web Application Developer',
    period: { en: 'Sep 2017 — Sep 2020', id: 'Sep 2017 — Sep 2020' },
    location: 'Greater Jakarta Area, Indonesia',
    highlights: {
      en: [
        'Rebuilt an IoT monitoring web application using GraphQL, Node.js, Prisma, PostgreSQL, Angular 5, and Bootstrap.',
        'Built ecommerce applications with Magento CMS and web applications with PHP CodeIgniter and MySQL.',
        'Developed an advertising marketplace with Laravel 7 and an EIA licensing system with Laravel 8 and Vue.js.',
        'Monitored staging and production issues and learned Java Spring Boot for product implementation.',
      ],
      id: [
        'Membangun ulang aplikasi web pemantauan IoT menggunakan GraphQL, Node.js, Prisma, PostgreSQL, Angular 5, dan Bootstrap.',
        'Membangun aplikasi e-commerce dengan Magento CMS serta aplikasi web dengan PHP CodeIgniter dan MySQL.',
        'Mengembangkan marketplace periklanan dengan Laravel 7 dan sistem perizinan EIA dengan Laravel 8 serta Vue.js.',
        'Memantau isu staging dan produksi serta mempelajari Java Spring Boot untuk implementasi produk.',
      ],
    },
    stack: ['GraphQL', 'Node.js', 'Prisma', 'PostgreSQL', 'Angular 5', 'Laravel', 'Vue.js', 'CodeIgniter', 'Magento'],
  },
  {
    id: 'ekomoditi',
    company: 'PT eKomoditi Solutions Indonesia',
    role: 'GIS Programmer',
    period: { en: 'Apr 2017 — Sep 2017', id: 'Apr 2017 — Sep 2017' },
    location: 'Greater Jakarta Area, Indonesia',
    highlights: {
      en: [
        'Built a web-based GIS using Leaflet.js, Bootstrap, and PHP CodeIgniter.',
        'Built an ERP system using native PHP.',
      ],
      id: [
        'Membangun aplikasi Web GIS menggunakan Leaflet.js, Bootstrap, dan PHP CodeIgniter.',
        'Membangun sistem ERP menggunakan PHP native.',
      ],
    },
    stack: ['Leaflet.js', 'Bootstrap', 'PHP CodeIgniter', 'Native PHP'],
  },
  {
    id: 'aecon',
    company: 'CV Aecon Consultant',
    role: 'Geographic Information System Developer',
    period: { en: 'Jul 2016 — Oct 2016', id: 'Jul 2016 — Okt 2016' },
    location: 'Semarang, Indonesia',
    highlights: {
      en: ['Created a spatial information system website for the city of Balikpapan.'],
      id: ['Membuat situs web sistem informasi spasial untuk Kota Balikpapan.'],
    },
    stack: ['GIS', 'Web Spatial Systems'],
  },
  {
    id: 'dsn',
    company: 'PT Dharma Satya Nusantara Tbk',
    role: 'GIS Specialist',
    period: { en: 'Jan 2014 — Jul 2014', id: 'Jan 2014 — Jul 2014' },
    location: 'East Jakarta, Indonesia',
    highlights: {
      en: [
        'Created map databases, conducted field surveys, operated survey equipment, and edited estate maps.',
        'Maintained land inventories and prepared daily progress reports.',
      ],
      id: [
        'Membuat basis data peta, melakukan survei lapangan, mengoperasikan peralatan survei, dan menyunting peta perkebunan.',
        'Memelihara inventaris lahan dan menyusun laporan progres harian.',
      ],
    },
    stack: ['Map Databases', 'Field Survey', 'Land Inventory'],
  },
  {
    id: 'tunas-konsultan',
    company: 'CV Tunas Konsultan',
    role: 'Drafter / GIS Specialist',
    period: { en: 'Jan 2011 — Dec 2013', id: 'Jan 2011 — Des 2013' },
    location: 'Indonesia',
    highlights: {
      en: ['Edited and created maps, conducted field surveys, and prepared reports.'],
      id: ['Menyunting dan membuat peta, melakukan survei lapangan, serta menyusun laporan teknis.'],
    },
    stack: ['Cartography', 'GIS Mapping', 'Field Survey'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages-frameworks',
    label: { en: 'Languages & Frameworks', id: 'Bahasa & Framework' },
    items: [
      'Node.js',
      'TypeScript',
      'JavaScript',
      'NestJS',
      'Express',
      'Fastify',
      'Python',
      'FastAPI',
      'PHP',
      'Laravel',
      'CodeIgniter',
      'Golang',
      'Java Spring Boot',
      'Visual Basic 6',
    ],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend', id: 'Frontend' },
    items: ['React.js', 'Next.js', 'Vue.js', 'Nuxt.js', 'Astro', 'Angular', 'Bootstrap', 'GraphQL'],
  },
  {
    id: 'databases-data',
    label: { en: 'Databases & Data', id: 'Basis Data & Data' },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Qdrant', 'Prisma', 'AWS Redshift'],
  },
  {
    id: 'cloud-devops',
    label: { en: 'Cloud & DevOps', id: 'Cloud & DevOps' },
    items: [
      'AWS ECS',
      'EC2',
      'S3',
      'Lambda',
      'CloudFront',
      'ECR',
      'Apache Airflow',
      'KrakenD API Gateway',
      'Google Pub/Sub',
    ],
  },
  {
    id: 'gis-spatial',
    label: { en: 'GIS & Spatial', id: 'GIS & Spasial' },
    items: [
      'GeoServer',
      'GeoPandas',
      'Shapely',
      'Rasterio',
      'Leaflet.js',
      'Spatial Databases',
      'GPS & Satellite Imagery',
    ],
  },
  {
    id: 'integrations',
    label: { en: 'Integrations', id: 'Integrasi' },
    items: [
      'DOKU Direct API',
      'FashnAI',
      'DeepSeek LLM',
      'WhatsApp Meta API',
      'Sunfish',
      'Odoo',
      'Magento',
      'Shopify',
      'Jira',
    ],
  },
];

export const EDUCATION = {
  institution: 'Universitas Diponegoro',
  degree: {
    en: 'Diploma in City and Regional Planning',
    id: 'Diploma Perencanaan Wilayah dan Kota',
  },
  period: '2007 — 2011',
};

export const CERTIFICATIONS = [
  'Angular and Node.js',
  'Data Science with Amazon SageMaker (AWS)',
  'EF SET English Certificate — Basic Proficiency (CEFR A1/A2)',
];

export const LANGUAGES = {
  en: ['Indonesian (Native)', 'English (Basic Proficiency)'],
  id: ['Bahasa Indonesia (Penutur Asli)', 'Bahasa Inggris (Kemahiran Dasar)'],
};
