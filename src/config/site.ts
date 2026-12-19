export interface NavCourse {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  lessons: number;
  hours: string;
  level: string;
  badge?: string;
  status: 'live' | 'waitlist';
  accent: 'purple' | 'coral' | 'emerald';
  repoUrl: string;
  topics: string[];
  modules: { title: string; lessons: number }[];
}

export interface ResourceItem {
  number: string;
  total: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stats: string[];
  accent: 'purple' | 'coral' | 'emerald';
  cliCommand?: string;
  codePreview?: string;
  primaryCta: { label: string; href: string };
  githubUrl: string;
  badge: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  project: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  url?: string;
  highlight?: boolean;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export const SITE = {
  brandName: 'datawithnikesh',
  brandPrefix: 'datawith',
  brandAccent: 'nikesh',
  author: {
    name: 'Nikesh Thorat',
    role: 'Lead / Senior Data Engineer · Google Cloud Professional Data Engineer',
    headline:
      'Lead / Senior Data Engineer | Scalable GCP & Snowflake Platforms, DataOps & AI-Ready Pipelines | BigQuery, Dataflow, Composer (Airflow) & Cross-Tenant Migrations',
    location: 'Pune, Maharashtra, India',
    writingSince: '2017',
    yearsExperience: '8+ yrs',
    initials: 'NT',
    avatar: '/images/nikesh-portrait.jpg',
    email: 'thoratnikesh@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/nikesh-thorat/',
    githubUrl: 'https://github.com/Nikesh002',
    portfolioUrl: 'https://nikesh002.github.io/',
    bioLead:
      'Senior / Lead Data Engineer with 8+ years building reliable, cost-effective cloud data platforms, cross-tenant migrations, and AI-ready pipelines on',
    bioHighlight: 'Google Cloud (BigQuery, Dataflow, Cloud Composer), Snowflake, and DataOps.',
    bioBody:
      'I have led zero-data-loss enterprise divestitures and platform migrations across Cognizant, Deloitte, Albertsons (Kroger merger), and Family Dollar / Dollar Tree—cutting GCP query costs by 50%+ across 20+ pipelines and reducing manual Airflow & validation ops by 70–75%. Every guide here reflects battle-tested production architecture.',
    credentials: [
      {
        title: 'Google Cloud Professional Data Engineer',
        meta: 'Google · Verified Nov 2026',
        url: 'https://www.credly.com/badges/59b03e3c-705a-46cb-add6-3cacebc1af47/public_url',
      },
      {
        title: 'Databricks Certified Data Engineer Professional',
        meta: 'Databricks · Verified Jul 2026',
        url: 'https://credentials.databricks.com/b331f807-566a-47d1-95fb-f1c63b2796a3#acc.8rsWFAzQ',
      },
      {
        title: 'Claude Certified Architect – Professional & Gemini Enterprise Agent Specialist',
        meta: 'Anthropic & Google · 2026',
        url: 'https://www.credly.com/badges/6d00123c-f85d-490a-95c4-496a6b10e7f4/public_url',
      },
      {
        title: 'Senior Data Engineer at Cognizant · B.S. Computer Science (SPPU)',
        meta: '8+ Years · Pune, India',
      },
    ],
  },
  seo: {
    title: 'Nikesh Thorat (datawithnikesh) — Google Cloud Data Engineer, BigQuery & DataOps',
    description:
      'Portfolio and technical blog of Nikesh Thorat, Lead / Senior Data Engineer specializing in Google Cloud (BigQuery, Dataflow, Cloud Composer, Pub/Sub), Snowflake, cross-tenant migrations, DataOps, and AI-ready data platforms.',
    siteUrl: 'https://nikesh002.github.io',
  },
  announcement: {
    badge: 'GCP Certified · Nov 2026',
    text: 'Google Cloud Professional Data Engineer · Databricks Pro · Claude Certified Architect — Open to Lead / Staff Data Engineer & Platform roles',
    ctaLabel: 'Connect on LinkedIn',
    ctaHref: 'https://www.linkedin.com/in/nikesh-thorat/',
  },
  hero: {
    scheduleBadge: 'Lead / Senior Data Engineer · Pune, India · 8+ Years Experience',
    headlineStart: 'I architect scalable',
    headlineMiddle: 'GCP & Snowflake platforms',
    headlineItalic: 'for AI-ready data.',
    subtitle:
      'Hi, I am Nikesh Thorat. I write practical, production-tested guides on BigQuery FinOps, Dataflow & Pub/Sub pipelines, Cloud Composer (Airflow) automation, and zero-data-loss enterprise GCP migrations.',
    metrics: [
      { value: '8+ yrs', label: 'building cloud data & enterprise platforms' },
      { value: '50%+', label: 'GCP cost & query latency reduction across 20+ ETLs' },
      { value: '75%', label: 'less manual ops via Airflow & Python automation' },
    ],
  },
  newsletter: {
    name: 'The Tuesday DataOps Dispatch',
    schedule: 'Every Tuesday, 7:00 PM IST',
    subscribers: 'GCP & Snowflake Data Engineers',
    openRate: 'Zero fluff · Real production lessons',
    placeholder: 'you@company.com',
    cta: 'Subscribe',
    tagline:
      'One practical deep-dive on BigQuery optimization, Dataflow, Cloud Composer, cross-tenant migrations, or AI-ready pipelines every Tuesday.',
  },
  marqueeTopics: [
    { name: 'BigQuery', italic: false },
    { name: 'Dataflow', italic: true },
    { name: 'Cloud Composer', italic: false },
    { name: 'Snowflake', italic: true },
    { name: 'Pub/Sub', italic: false },
    { name: 'Airflow', italic: true },
    { name: 'Terraform', italic: false },
    { name: 'DataOps', italic: true },
    { name: 'AI Agents', italic: false },
    { name: 'FinOps', italic: true },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikesh-thorat/' },
    { label: 'GitHub', href: 'https://github.com/Nikesh002' },
    { label: 'Portfolio', href: 'https://nikesh002.github.io/' },
    { label: 'Email', href: 'mailto:thoratnikesh@gmail.com' },
    { label: 'RSS', href: '/rss.xml' },
  ],
  suggestedSearches: [
    'BigQuery',
    'Dataflow',
    'Pub/Sub',
    'Cloud Composer',
    'Terraform',
    'Snowflake',
  ],
  comments: {
    // Free GitHub Discussions comments via https://giscus.app (same system as codewithmukesh.com)
    // Set enabled: true after enabling Discussions on your GitHub repo and pasting repoId & categoryId
    enabled: false,
    repo: 'Nikesh002/Nikesh002.github.io',
    repoId: '',
    category: 'Announcements',
    categoryId: '',
  },
  newsletterDelivery: {
    // 'formsubmit' works for $0 with zero signup (emails signups & contact messages to thoratnikesh@gmail.com).
    // Later, if you want automated bulk newsletters, switch provider to 'buttondown' or 'kit'.
    provider: 'formsubmit' as 'formsubmit' | 'buttondown' | 'kit',
    formsubmitEndpoint: 'https://formsubmit.co/ajax/thoratnikesh@gmail.com',
    buttondownUsername: '',
    customActionUrl: '',
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Apr 2026 – Present',
    role: 'Senior Data Engineer (Migration Lead)',
    company: 'Cognizant',
    project: 'Family Dollar / Dollar Tree — Customer360 GCP Cross-Tenant Divestiture',
    location: 'Pune, India · Hybrid',
    highlights: [
      'Led Customer360 lift-and-shift data separation into an independent GCP tenant across 4 GCP projects with zero business disruption and 100% SLA adherence.',
      'Directed a six-wave deployment cutover sequencing 21 Dataflow pipelines, Cloud Functions, Cloud Scheduler jobs, and Pub/Sub topics with TDD authoring and risk reviews.',
      'Led Terraform feasibility assessment across migration scope, identifying automation risks on custom Dataflow jobs and briefing client leadership.',
      'Unblocked critical external integrations (Epsilon CDP, Dunnhumby SFTP) via cross-tenant connectivity and Secret Manager credential remediation.',
    ],
    stack: ['BigQuery', 'Dataflow', 'Pub/Sub', 'Cloud Functions', 'GCS', 'Secret Manager', 'Terraform'],
  },
  {
    period: 'Feb 2025 – Mar 2026',
    role: 'Senior Data Engineer',
    company: 'Cognizant',
    project: 'Albertsons — GCP FinOps, Airflow Automation & Legacy ETL Modernization',
    location: 'Pune, India',
    highlights: [
      'Optimized 20+ ETL pipelines and BigQuery stored procedures, reducing GCP compute cost and improving query retrieval performance by 50%.',
      'Built a Python + Airflow DAG monitoring & validation framework that cut daily manual ops by ~75% (45 mins → 10 mins).',
      'Led DIF-to-Audi ETL migration with zero data loss and modernized legacy SAP Crystal Reports & shell ETLs into scalable BigQuery + Airflow workflows.',
      'Designed dynamic SQL data profiling tools and Retail Cockpit monitoring dashboards for faster production RCA.',
    ],
    stack: ['BigQuery', 'Cloud Composer', 'Airflow', 'Python', 'SQL', 'FinOps'],
  },
  {
    period: 'Oct 2023 – Jan 2025',
    role: 'Senior Data Engineer',
    company: 'Cognizant',
    project: 'Albertsons (Kroger Merger) — DivestCo Snowflake & GCP Migration',
    location: 'Pune, India',
    highlights: [
      'Led DivestCo data migration for CNS integration across Snowflake and GCP with 100% on-time delivery; recognized with Star of the Month & client appreciation.',
      'Engineered Snowflake pipelines using Streams, Snowpipe, Stages, and Stored Procedures, boosting processing speed by 30%.',
      'Automated ingestion, iCEDQ validation, and Unix workflows—cutting manual effort by 70%—and streamlined CI/CD with GitHub Actions (-25% release time).',
      'Developed 100+ optimized SQL queries and Python analytics tooling improving retrieval speed by 50% across 100+ tables.',
    ],
    stack: ['Snowflake', 'GCP', 'Snowpipe', 'Python', 'iCEDQ', 'GitHub Actions', 'Airflow'],
  },
  {
    period: 'Dec 2022 – Dec 2023',
    role: 'Data Science & Analytics Apprenticeships / Internships',
    company: 'PW (PhysicsWallah) · Pantech ProLabs · CloudyML',
    project: 'Applied ML, Python Analytics & BI Foundations',
    location: 'Remote',
    highlights: [
      'Built end-to-end Python, SQL, statistical modeling, and ML/DL projects spanning CV, NLP, and big-data analytics.',
      'Delivered Power BI & Tableau dashboards for real-world sales datasets, surfacing insights tied to ~18% reported sales efficiency improvement.',
    ],
    stack: ['Python', 'SQL', 'Pandas', 'Power BI', 'Tableau', 'Machine Learning'],
  },
  {
    period: 'Nov 2020 – Dec 2022',
    role: 'Middleware Admin (Offshore Tower Lead)',
    company: 'Tata Consultancy Services (TCS)',
    project: 'Pacific Life — Enterprise Middleware, Upgrades & DevSecOps',
    location: 'Remote',
    highlights: [
      'Led offshore middleware tower delivering migrations, consolidations, patching, and heap/thread-dump debugging across Linux/UNIX & Windows.',
      'Authored operational SOPs, mentored junior engineers, and earned 5 consecutive top "A" performance bands plus Best Team & On The Spot awards.',
    ],
    stack: ['Linux/UNIX', 'Middleware', 'Tableau Server', 'DevSecOps', 'Agile'],
  },
  {
    period: 'Feb 2017 – Aug 2020',
    role: 'System Administrator / NOC Engineer',
    company: 'Tata Consultancy Services (TCS)',
    project: 'PwC — Global Infrastructure, Cloud Networks & Security Operations',
    location: 'Bengaluru, India',
    highlights: [
      'Supported global enterprise users across VPN, routing/switching, firewalls, server builds, backups, and cloud infrastructure security.',
    ],
    stack: ['Cloud Infrastructure', 'Networking', 'Linux', 'Splunk', 'ITIL'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Google Cloud Professional Data Engineer',
    issuer: 'Google Cloud',
    issued: 'Nov 2026',
    url: 'https://www.credly.com/badges/59b03e3c-705a-46cb-add6-3cacebc1af47/public_url',
    highlight: true,
  },
  {
    title: 'Databricks Certified Data Engineer Professional',
    issuer: 'Databricks',
    issued: 'Jul 2026',
    url: 'https://credentials.databricks.com/b331f807-566a-47d1-95fb-f1c63b2796a3#acc.8rsWFAzQ',
    highlight: true,
  },
  {
    title: 'Claude Certified Architect – Professional',
    issuer: 'Anthropic',
    issued: 'Oct 2026',
    url: 'https://www.credly.com/badges/6d00123c-f85d-490a-95c4-496a6b10e7f4/public_url',
    highlight: true,
  },
  {
    title: 'Certified Partner Specialist: Gemini Enterprise Agent Development',
    issuer: 'Google',
    issued: 'Sep 2026',
    url: 'https://www.credly.com/earner/earned/badge/e2e79de0-3fe0-4707-aea7-fa44fcfafb82',
    highlight: true,
  },
  {
    title: 'Snowflake University Platform Skills Badge',
    issuer: 'Snowflake',
    issued: 'Jul 2026',
    url: 'https://achieve.snowflake.com/02e3e78c-50b1-4d56-bca0-a38e89644810#acc.s04aoYUD',
  },
  {
    title: 'Build a Data Warehouse with BigQuery Skill Badge',
    issuer: 'Google Cloud',
    issued: 'Jul 2026',
    url: 'https://www.credly.com/badges/fe6115ce-cfc1-4447-9ce9-394c85682943/linked_in_profile',
  },
  {
    title: 'Derive Insights from BigQuery Data Skill Badge',
    issuer: 'Google Cloud',
    issued: 'Jul 2026',
    url: 'https://www.credly.com/badges/c7f61845-2769-472c-a15d-d73ffc5cce81/linked_in_profile',
  },
  {
    title: 'Implement Cloud Storage and Data Protection Solutions',
    issuer: 'Google Cloud',
    issued: 'Jul 2026',
    url: 'https://www.credly.com/badges/b4353add-13ba-408d-a26d-990ede8f5112/linked_in_profile',
  },
  {
    title: 'GitHub Copilot & Vibe Code Hackathon',
    issuer: 'Microsoft & Cognizant',
    issued: 'Sep 2026',
  },
  {
    title: 'Oracle AI Database & Fusion AI Agent Studio Foundations',
    issuer: 'Oracle',
    issued: 'Oct 2026',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science (B.S.), Computer Science',
  institution: 'Savitribai Phule Pune University',
  period: 'Jun 2013 – Apr 2016',
  grade: 'First Class',
};

export const AWARDS = [
  {
    title: 'Star of the Month & Client Appreciation',
    org: 'Cognizant (Albertsons / DivestCo)',
    year: '2024',
    detail: 'Recognized for 100% on-time delivery and defect reduction across the Kroger–Albertsons DivestCo migration.',
  },
  {
    title: '5 Consecutive "A" Performance Bands',
    org: 'Tata Consultancy Services',
    year: '2022',
    detail: 'Sustained top annual performance rating across five consecutive review cycles.',
  },
  {
    title: 'Best Team Award & On The Spot Award',
    org: 'Tata Consultancy Services',
    year: '2020 – 2021',
    detail: 'Awarded for critical-incident troubleshooting and team delivery excellence.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Nikesh brings exceptional technical depth, continuous upskilling, and meticulous attention to detail—consistently elevating both team delivery and customer experience.',
    author: 'Srikant Nair',
    role: 'Service Manager',
  },
  {
    quote:
      'His fast troubleshooting, timely upgrades, and thorough communication kept our production analytics platform stable with minimal downtime.',
    author: 'Kim Waters',
    role: 'BI Consultant, Pacific Life',
  },
  {
    quote:
      'Over 5+ years working together, Nikesh stood out for his proactivity, technical soundness, and ability to inspire everyone around him to deliver results.',
    author: 'Stan Thomas',
    role: 'Lead Consultant',
  },
  {
    quote:
      'Pivotal contributions across DevSecOps and Middleware—his proactive documentation and knowledge sharing noticeably raised overall team efficiency.',
    author: 'Younes Benkaci',
    role: 'Client Stakeholder, Pacific Life',
  },
];

export const COURSES: NavCourse[] = [
  {
    slug: 'bigquery-zero-to-hero',
    number: '01',
    title: 'BigQuery Architecture & Cost Mastery',
    shortTitle: 'BigQuery Mastery',
    description:
      'Master Capacitor storage internals, partitioning, clustering, stored procedure tuning, and INFORMATION_SCHEMA FinOps—distilled from cutting production GCP spend by 50%+.',
    lessons: 28,
    hours: '18+ hours',
    level: 'Intermediate → Advanced',
    badge: 'Free',
    status: 'live',
    accent: 'purple',
    repoUrl: 'https://github.com/Nikesh002',
    topics: ['BigQuery', 'SQL', 'FinOps', 'Data Modeling'],
    modules: [
      { title: 'Capacitor Columnar Storage & Partitioning Internals', lessons: 6 },
      { title: 'Clustering, Search Indexes & Materialized Views', lessons: 7 },
      { title: 'Slot Reservations, Autoscaling & Query Plan Profiling', lessons: 8 },
      { title: 'Governance, Row-Level Security & Cross-Tenant Migrations', lessons: 7 },
    ],
  },
  {
    slug: 'dataflow-apache-beam-handbook',
    number: '02',
    title: 'Streaming & Divestiture Pipelines with Pub/Sub & Dataflow',
    shortTitle: 'Pub/Sub & Dataflow',
    description:
      'Design resilient real-time event pipelines and wave-sequenced Dataflow deployments using Apache Beam, watermarks, dead-letter queues, and BigQuery Storage Write API.',
    lessons: 22,
    hours: '14+ hours',
    level: 'Intermediate',
    badge: 'Free',
    status: 'live',
    accent: 'coral',
    repoUrl: 'https://github.com/Nikesh002',
    topics: ['Dataflow', 'Apache Beam', 'Pub/Sub', 'Streaming'],
    modules: [
      { title: 'Pub/Sub Schemas, Ordering Keys & Exactly-Once Delivery', lessons: 5 },
      { title: 'Apache Beam Windowing, Triggers & Late Data Handling', lessons: 7 },
      { title: 'BigQuery Storage Write API & Dead-Letter Routing', lessons: 5 },
      { title: 'Multi-Wave Cutover Sequencing & Production Monitoring', lessons: 5 },
    ],
  },
  {
    slug: 'dbt-composer-modern-elt',
    number: '03',
    title: 'Modern ELT & DataOps with Cloud Composer & dbt',
    shortTitle: 'Composer & dbt ELT',
    description:
      'Orchestrate tested Medallion lakehouses on BigQuery and Snowflake with Airflow DAG automation, Python validation checks, and GitHub Actions CI/CD.',
    lessons: 18,
    hours: '11+ hours',
    level: 'All levels',
    badge: 'Free',
    status: 'live',
    accent: 'emerald',
    repoUrl: 'https://github.com/Nikesh002',
    topics: ['Cloud Composer', 'Airflow', 'dbt', 'DataOps'],
    modules: [
      { title: 'Medallion Warehouse Modeling (Bronze, Silver, Gold)', lessons: 5 },
      { title: 'Incremental Strategies & Partition Pruning in dbt', lessons: 5 },
      { title: 'Cloud Composer 3 DAG Design & Automated Health Checks', lessons: 4 },
      { title: 'CI/CD with GitHub Actions & Data Quality Contracts', lessons: 4 },
    ],
  },
  {
    slug: 'gcp-data-engineer-certification',
    number: '04',
    title: 'GCP Professional Data Engineer & AI-Ready Data Playbook',
    shortTitle: 'PDE Exam & AI Data',
    description:
      'Built from passing the Google Cloud Professional Data Engineer & Gemini Enterprise Agent certs: storage matrices, governance, CMEK, and AI-ready data contracts.',
    lessons: 24,
    hours: '16+ hours',
    level: 'Certification Prep',
    badge: 'Waitlist',
    status: 'waitlist',
    accent: 'purple',
    repoUrl: 'https://github.com/Nikesh002',
    topics: ['Certification', 'Architecture', 'Bigtable', 'AI Agents'],
    modules: [
      { title: 'Storage Selection Matrix: BigQuery vs Bigtable vs Spanner', lessons: 6 },
      { title: 'Cross-Tenant Migrations & Wave Cutover Playbooks', lessons: 6 },
      { title: 'IAM, Secret Manager, CMEK, VPC-SC & Data Protection', lessons: 6 },
      { title: 'AI-Ready Foundations: Gemini Agents, MCP & Schema Trust', lessons: 6 },
    ],
  },
];

export const RESOURCES: ResourceItem[] = [
  {
    number: '01',
    total: '03',
    slug: 'gcp-data-kit',
    title: 'GCP Cross-Tenant Migration & DataOps Blueprint',
    tagline: 'Terraform + BigQuery + Dataflow + Cloud Composer patterns',
    description:
      'A practical blueprint distilled from multi-wave GCP tenant separations (21+ Dataflow jobs, Pub/Sub topics, Cloud Functions, and Secret Manager). Covers blast-radius state splitting, Terraform feasibility checks, and automated DAG health monitoring.',
    stats: ['Multi-wave cutover', '4-project GCP layout', 'Airflow DAG monitor', 'MIT License'],
    accent: 'coral',
    cliCommand: 'git clone https://github.com/Nikesh002/Github_Projects_Repo.git',
    codePreview: `infra/
├── 00-foundation/            # Cross-tenant IAM, VPC, Secret Manager
├── 10-bigquery-warehouse/    # Partitioned datasets + FinOps labels
├── 20-streaming-waves/       # Pub/Sub topics + Dataflow templates
└── 30-composer-dataops/      # Airflow DAGs + automated validation`,
    primaryCta: { label: 'Read Terraform guide', href: '/blog/terraform-gcp-data-platform-modules/' },
    githubUrl: 'https://github.com/Nikesh002/Github_Projects_Repo',
    badge: 'Architecture Kit',
  },
  {
    number: '02',
    total: '03',
    slug: 'bq-finops-auditor',
    title: 'BigQuery FinOps & Query Profiling Playbook',
    tagline: 'SQL diagnostic pack behind 50%+ GCP cost & retrieval gains',
    description:
      'Zero-dependency INFORMATION_SCHEMA SQL views and dynamic profiling queries for spotting unpartitioned scans, tuning BigQuery stored procedures, and comparing On-Demand vs Enterprise slot autoscaling.',
    stats: ['INFORMATION_SCHEMA.JOBS', '50%+ cost playbook', 'Slot vs On-Demand SQL', 'Free SQL pack'],
    accent: 'purple',
    cliCommand: 'bq query --use_legacy_sql=false < queries/top_expensive_queries_30d.sql',
    codePreview: `SELECT
  user_email,
  COUNT(*) AS job_count,
  ROUND(SUM(total_bytes_billed) / POW(1024, 4), 2) AS tb_billed,
  ROUND(SUM(total_slot_ms) / 3600000, 1) AS slot_hours
FROM \`region-us\`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
GROUP BY 1 ORDER BY tb_billed DESC LIMIT 20;`,
    primaryCta: { label: 'Read BigQuery FinOps guide', href: '/blog/bigquery-partitioning-clustering-cost-guide/' },
    githubUrl: 'https://github.com/Nikesh002',
    badge: 'FinOps Pack',
  },
  {
    number: '03',
    total: '03',
    slug: 'analytics-projects-archive',
    title: 'Python, SQL & Data Analytics Projects Archive',
    tagline: 'End-to-end EDA, KPMG analytics & MySQL case studies',
    description:
      'Curated repository of applied data science and analytics projects—including KPMG Sprocket Central customer strategy, Global Terrorism EDA in Power BI, and Python/MySQL case studies on HR analytics, workplace safety, and user behavior.',
    stats: ['5+ complete case studies', 'Python & SQL', 'Power BI & Tableau', 'Open on GitHub'],
    accent: 'emerald',
    codePreview: `01. Global Terrorism EDA       -> Power BI hot-zone & trend analysis
02. Sprocket Central (KPMG)    -> Data quality, segmentation & dashboards
03. Workplace Fatality Study   -> Python + MySQL safety analytics
04. HR & Instagram Analytics   -> SQL cohort & engagement queries`,
    primaryCta: { label: 'Browse GitHub repository', href: 'https://github.com/Nikesh002/Github_Projects_Repo' },
    githubUrl: 'https://github.com/Nikesh002/Github_Projects_Repo',
    badge: 'GitHub Portfolio',
  },
];
