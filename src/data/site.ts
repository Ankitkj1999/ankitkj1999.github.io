export interface Metric {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface SystemCase {
  id: string;
  index: string;
  company: string;
  period: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  diagram: 'streaming' | 'cicd' | 'quality';
  stack: string[];
  accent: 'emerald' | 'amber';
}

export interface OssContribution {
  repo: string;
  number: number;
  title: string;
  status: 'merged' | 'open';
  area: string;
  url: string;
  summary: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  companyUrl?: string;
  location: string;
  role: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  validity: string;
}

export interface WritingItem {
  platform: string;
  title: string;
  stat: string;
  description: string;
  url: string;
  badge: string;
}

export interface ProjectBuild {
  name: string;
  category: string;
  description: string;
  metric?: string;
  stack: string[];
  url: string;
  linkLabel: string;
  featured?: boolean;
  isPersonal?: boolean;
}

export interface LinkItem {
  name: string;
  handle: string;
  description: string;
  url: string;
  icon:
    | 'resume'
    | 'portfolio'
    | 'linkedin'
    | 'github'
    | 'mail'
    | 'database'
    | 'gfg'
    | 'hashnode'
    | 'twitter'
    | 'codewars'
    | 'play'
    | 'whatsapp';
  group: 'Hiring & Core' | 'Code & Data' | 'Writing & Practice' | 'Direct & Social';
  primary?: boolean;
}

export const SITE = {
  name: 'Ankit Kumar',
  shortName: 'Ankit',
  role: 'Data Engineer',
  tagline: 'ETL Pipelines · Streaming · Lakehouse Infrastructure',
  location: 'Gurugram, India',
  availability: 'Open to Data Engineering roles',
  email: 'ankit.k.j1999@gmail.com',
  url: 'https://ankitkj1999.github.io',
  resumeUrl: '/Ankit_Kumar_Resume.pdf',
  githubUrl: 'https://github.com/Ankitkj1999',
  linkedinUrl: 'https://www.linkedin.com/in/ankitkj1999/',
  contactFormEndpoint:
    'https://script.google.com/macros/s/AKfycbz7FCE_PJinOYtVJzYwd3QRYTm9izbp84rg4BZUsMY9cDEh-VKshU6SaT7JREFxafWd/exec',
  metaDescription:
    'Data Engineer with 3.5 years of experience building reliable ETL pipelines, real-time AWS streaming systems, and CI/CD-backed lakehouse infrastructure. Merged contributor to Apache Iceberg Python.',
  bio: 'Data Engineer with 3.5 years of experience building automated ETL pipelines, real-time streaming systems, and cloud data infrastructure across hospitality, e-commerce, and SaaS. Focused on reliable production systems, testable pipelines, and upstream open-source data tooling.',
} as const;

export const PROOF_METRICS: Metric[] = [
  { value: '3.5 yrs', label: 'Data engineering' },
  { value: '5M+', label: 'Events ingested / day' },
  { value: '65+', label: 'Glue jobs in Git CI/CD' },
  { value: '28%', label: 'AWS cost cut' },
  { value: '2 merged', label: 'PyIceberg PRs', highlight: true },
  { value: '7M+', label: 'GfG article views' },
];

export const STACK_MARQUEE: string[] = [
  'Python',
  'SQL',
  'PySpark',
  'Apache Iceberg',
  'AWS Glue',
  'Redshift',
  'Kinesis',
  'Terraform',
  'GitHub Actions',
  'Apache Airflow',
  'Databricks',
  'PostgreSQL',
  'dbt',
  'Docker',
];

export const FLAGSHIP_SYSTEMS: SystemCase[] = [
  {
    id: 'realtime-ingestion',
    index: '01',
    company: 'Zalon',
    period: '2024 – 2026',
    title: 'Real-Time Event Ingestion & Cost Tuning',
    summary:
      'Built the streaming backbone handling 5M+ daily application events while cutting monthly AWS data spend by 28%.',
    problem:
      'High-volume event traffic and legacy MongoDB extracts were slow to query, expensive to store, and unreliable for downstream analytics.',
    solution:
      'Architected a Kinesis → Lambda → S3 ingestion path paired with 10+ Glue/PySpark ETL jobs migrating 500K+ SKUs into Redshift & PostgreSQL.',
    impact: '5M+ events/day · 28% lower AWS spend · automated S3 lifecycle & DPU right-sizing',
    diagram: 'streaming',
    stack: ['AWS Kinesis', 'Lambda', 'S3', 'Glue / PySpark', 'Redshift'],
    accent: 'emerald',
  },
  {
    id: 'glue-cicd-platform',
    index: '02',
    company: 'Lemon Tree Hotels',
    period: '2026 – Present',
    title: '65+ AWS Glue Jobs Under Git, Tests & Terraform',
    summary:
      'Turned ad-hoc cloud ETL jobs into a versioned, pipeline-oriented platform with 300+ automated unit and integration tests.',
    problem:
      'Manually managed Glue scripts, unversioned Lambda deploys, and concurrent Tableau Bridge refreshes created brittle releases and CPU contention.',
    solution:
      'Standardized Lambda provisioning via Terraform + GitHub Actions, migrated ~65 Glue jobs into a tested monorepo, and rewrote customer dedup using PySpark BFS.',
    impact: '65+ jobs migrated · 300+ tests · deterministic sequential Tableau refreshes',
    diagram: 'cicd',
    stack: ['Terraform', 'GitHub Actions', 'PySpark BFS', 'AWS Glue', 'Tableau Bridge'],
    accent: 'emerald',
  },
  {
    id: 'data-quality-iceberg',
    index: '03',
    company: 'Production + Upstream OSS',
    period: 'Ongoing',
    title: 'Data Quality Frameworks & Lakehouse Internals',
    summary:
      'From schema-drift guards in production ETL to fixing metadata table bugs upstream in Apache Iceberg Python.',
    problem:
      'Silent schema drift, partition renames, and dropped source columns break analytics trust and corrupt inspect-table outputs.',
    solution:
      'Built automated schema-drift, deduplication, and normalization checks internally — and fixed partition field-id mapping & dropped source column handling in PyIceberg.',
    impact: '2 merged PRs in apache/iceberg-python · 12 open PRs across Iceberg, dbt & Ibis',
    diagram: 'quality',
    stack: ['Apache Iceberg', 'PyIceberg', 'Schema Validation', 'dbt-adapters', 'Ibis'],
    accent: 'amber',
  },
];

export const OSS_CONTRIBUTIONS: OssContribution[] = [
  {
    repo: 'apache/iceberg-python',
    number: 4363,
    title: 'fix(inspect): map partition record by field id to support renamed partition fields',
    status: 'merged',
    area: 'Metadata Tables',
    url: 'https://github.com/apache/iceberg-python/pull/4363',
    summary: 'Prevents inspect tables from dropping or misattributing partition values after a partition field rename.',
  },
  {
    repo: 'apache/iceberg-python',
    number: 4356,
    title: 'fix(inspect): resolve dropped partition source columns in specs_struct',
    status: 'merged',
    area: 'Schema Evolution',
    url: 'https://github.com/apache/iceberg-python/pull/4356',
    summary: 'Fixes table.inspect metadata table failures after stopping partitioning on and dropping a source column.',
  },
  {
    repo: 'apache/iceberg',
    number: 19101,
    title: 'Core: Persist storage credentials in FileIOParser',
    status: 'open',
    area: 'Core Java',
    url: 'https://github.com/apache/iceberg/pull/19101',
    summary: 'Ensures storage credentials survive serialization and deserialization inside FileIOParser.',
  },
  {
    repo: 'apache/iceberg',
    number: 18941,
    title: 'API: Prevent arithmetic overflow for integer and long bounds in ProjectionUtil',
    status: 'open',
    area: 'Partition Pruning',
    url: 'https://github.com/apache/iceberg/pull/18941',
    summary: 'Eliminates integer/long boundary overflow edge cases in truncate, date, and timestamp transforms.',
  },
  {
    repo: 'apache/iceberg',
    number: 18939,
    title: 'Core: Close partition statistics scan in testCopyOnWriteDelete',
    status: 'open',
    area: 'Resource Safety',
    url: 'https://github.com/apache/iceberg/pull/18939',
    summary: 'Properly closes partition statistics scans to resolve test resource leaks on Windows.',
  },
  {
    repo: 'dbt-labs/dbt-adapters',
    number: 2313,
    title: 'fix(snowflake): only alter comments for documented columns in alter_column_comment',
    status: 'open',
    area: 'Snowflake',
    url: 'https://github.com/dbt-labs/dbt-adapters/pull/2313',
    summary: 'Stops a loop-condition bug from erasing comments on undocumented Snowflake columns.',
  },
  {
    repo: 'dbt-labs/dbt-adapters',
    number: 2308,
    title: 'fix(dbt-adapters): strip terminal semicolons from subquery wrappers',
    status: 'open',
    area: 'SQL Macros',
    url: 'https://github.com/dbt-labs/dbt-adapters/pull/2308',
    summary: 'Prevents syntax errors when adapters wrap SQL containing trailing semicolons.',
  },
  {
    repo: 'dbt-labs/dbt-adapters',
    number: 2305,
    title: 'fix(dbt-adapters): skip expand_target_column_types on sync_all_columns',
    status: 'open',
    area: 'Schema Change',
    url: 'https://github.com/dbt-labs/dbt-adapters/pull/2305',
    summary: 'Avoids redundant column-type expansion when on_schema_change is sync_all_columns.',
  },
  {
    repo: 'dbt-labs/dbt-adapters',
    number: 2304,
    title: 'fix(dbt-adapters): suppress validate_doc_columns warnings during clone',
    status: 'open',
    area: 'Adapter UX',
    url: 'https://github.com/dbt-labs/dbt-adapters/pull/2304',
    summary: 'Cleans up spurious documentation column warnings during clone operations.',
  },
  {
    repo: 'dbt-labs/dbt-adapters',
    number: 2306,
    title: 'docs(adapters): add integration test docs across adapter contributing guides',
    status: 'open',
    area: 'Docs',
    url: 'https://github.com/dbt-labs/dbt-adapters/pull/2306',
    summary: 'Documents integration test workflows across adapter contributor guides.',
  },
  {
    repo: 'dbt-labs/dbt-mcp',
    number: 971,
    title: 'fix(dbt_cli): surface errors and timeouts in get_node_details_dev and _get_manifest',
    status: 'open',
    area: 'Observability',
    url: 'https://github.com/dbt-labs/dbt-mcp/pull/971',
    summary: 'Prevents silent swallowing of dbt CLI errors and timeouts.',
  },
  {
    repo: 'dbt-labs/dbt-mcp',
    number: 969,
    title: 'fix(ci): check release PR unreleased changelog parity with main',
    status: 'open',
    area: 'CI / Release',
    url: 'https://github.com/dbt-labs/dbt-mcp/pull/969',
    summary: 'Adds automated changelog parity checks between release PRs and main.',
  },
  {
    repo: 'ibis-project/ibis',
    number: 12221,
    title: 'fix(duckdb): map TIME_NS to time type',
    status: 'open',
    area: 'DuckDB',
    url: 'https://github.com/ibis-project/ibis/pull/12221',
    summary: 'Adds DuckDB TIME_NS type mapping to Ibis time type.',
  },
  {
    repo: 'ibis-project/ibis',
    number: 12220,
    title: 'fix(pandas): avoid accessing deprecated future.infer_string on pandas >= 3.1',
    status: 'open',
    area: 'Pandas',
    url: 'https://github.com/ibis-project/ibis/pull/12220',
    summary: 'Removes Pandas4Warning emissions on pandas >= 3.1.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Jun 2026 – Present',
    company: 'Lemon Tree Hotels',
    companyUrl: 'https://www.lemontreehotels.com',
    location: 'Gurugram, India',
    role: 'Data Engineer',
    highlights: [
      'Implemented Terraform + GitHub Actions CI/CD for AWS Lambda deployments, standardizing infrastructure provisioning and repeatable releases.',
      'Migrated ~65 AWS Glue jobs into a pipeline-oriented Git repository backed by 300+ unit and integration tests.',
      'Rewrote the customer deduplication pipeline in PySpark using Breadth-First Search (BFS) for scalable graph traversal.',
      'Eliminated intermittent Tableau Bridge / private-VPC Redshift refresh failures by switching concurrent refreshes to controlled sequential execution.',
    ],
    stack: ['PySpark', 'AWS Glue', 'Terraform', 'GitHub Actions', 'Redshift'],
  },
  {
    period: 'Apr 2024 – Jun 2026',
    company: 'Zalon',
    companyUrl: 'https://zalon.in',
    location: 'Gurugram, India',
    role: 'Data Engineer',
    highlights: [
      'Designed real-time ingestion with AWS Kinesis, Lambda, and S3 processing 5M+ daily application events for analytics and feature workloads.',
      'Built and tuned 10+ AWS Glue/PySpark and Python ETL pipelines over 500K+ SKUs, migrating legacy MongoDB data into Redshift and PostgreSQL.',
      'Rolled out automated data quality, schema-drift, deduplication, and normalization checks reducing stale-data incidents.',
      'Cut monthly AWS data infrastructure spend by 28% by right-sizing Glue DPUs and automating S3 lifecycle policies.',
    ],
    stack: ['Kinesis', 'Lambda', 'S3', 'Glue', 'PostgreSQL', 'MongoDB'],
  },
  {
    period: 'Sep 2023 – Apr 2024',
    company: 'Techtonic',
    location: 'Ghaziabad, India',
    role: 'Data Engineer',
    highlights: [
      'Built Python REST API ingestion pipelines into PostgreSQL handling 50K+ daily records with validation, deduplication, and SQL reporting views.',
      'Used Firebase Analytics funnels to pinpoint user drop-offs, contributing to a 21% lift in retention; archived processed exports to S3.',
    ],
    stack: ['Python', 'PostgreSQL', 'REST APIs', 'AWS S3', 'Firebase'],
  },
  {
    period: 'Jun 2023 – Sep 2023',
    company: 'Tekniko',
    location: 'Noida, India',
    role: 'Data Engineering Intern',
    highlights: [
      'Built Python and Pandas pipelines to clean, deduplicate, and normalize 100K+ raw activity records into PostgreSQL, saving 10+ hours/week of manual reporting.',
    ],
    stack: ['Python', 'Pandas', 'PostgreSQL'],
  },
];

export const EDUCATION = {
  degree: 'B.Tech. in Computer Science & Engineering',
  school: 'Lovely Professional University',
  location: 'Punjab, India',
  period: '2019 – 2023',
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'SQL', 'JavaScript', 'Bash'],
  },
  {
    label: 'Processing & Lakehouse',
    items: ['PySpark', 'Apache Spark', 'Spark SQL', 'Databricks', 'Pandas', 'GraphX', 'Apache Iceberg'],
  },
  {
    label: 'Cloud (AWS & Azure)',
    items: [
      'AWS S3',
      'Redshift',
      'Glue',
      'Athena',
      'Lambda',
      'EventBridge',
      'Step Functions',
      'EC2',
      'Azure ADF',
      'Synapse',
      'ADLS Gen2',
    ],
  },
  {
    label: 'Streaming & Storage',
    items: ['AWS Kinesis', 'RabbitMQ', 'OpenSearch', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    label: 'Orchestration & IaC',
    items: ['Apache Airflow', 'Terraform', 'GitHub Actions', 'Docker', 'Linux', 'FastAPI', 'Node.js'],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
    issuer: 'Oracle',
    validity: 'Nov 2026 – Nov 2028',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    validity: 'Jan 2025 – Jan 2028',
  },
];

export const WRITING_HIGHLIGHTS: WritingItem[] = [
  {
    platform: 'GeeksforGeeks',
    title: 'Technical Articles & Tutorials',
    stat: '65+ articles · 7M+ views',
    description: 'Deep-dive guides on Python, SQL, data structures, and engineering fundamentals read by millions of developers.',
    url: 'https://www.geeksforgeeks.org/profile/ankit_kumar_?tab=articles',
    badge: '7M+ Views',
  },
  {
    platform: 'DataPathSala',
    title: 'Data Engineering Problem Solving',
    stat: 'Rank #4 · Level 8 Grandmaster',
    description: '301 / 439 SQL & data engineering problems solved with a 64-day streak on the DataPathSala leaderboard.',
    url: 'https://datapathsala.com/u/Ankit_Kumar_1999',
    badge: 'Rank #4',
  },
  {
    platform: 'Hashnode',
    title: 'Developer Blog',
    stat: 'Engineering Notes',
    description: 'Practical write-ups on building backend services, cloud infrastructure, and real-world pipeline lessons.',
    url: 'https://ankitkj1999.hashnode.dev/',
    badge: 'Blog',
  },
];

export const OTHER_BUILDS: ProjectBuild[] = [
  {
    name: 'Zalon E-commerce Platform',
    category: 'Web & Mobile',
    description: 'Next.js SSR commerce platform spanning 14+ microservices. Cut API latency from 18s to 63ms across 1,700+ zero-downtime deployments.',
    metric: '18s → 63ms API',
    stack: ['Next.js', 'Node.js', 'RabbitMQ', 'Redis', 'MongoDB'],
    url: 'https://zalon.in',
    linkLabel: 'Visit Site',
    featured: true,
  },
  {
    name: 'Community Console — 8 Android Apps',
    category: 'Pet Projects · Play Store',
    description: 'Weekend side projects on Google Play: LPU Notes (academic study hub) plus 7 multilingual GK quiz apps (English, Tamil, Telugu, Marathi, Malayalam & Bengali).',
    metric: '8 live apps',
    stack: ['Flutter', 'Dart', 'Firebase', 'Google Play'],
    url: 'https://play.google.com/store/apps/developer?id=Community+Console',
    linkLabel: 'Play Store',
    featured: true,
    isPersonal: true,
  },
  {
    name: 'GK Sage — AI Learning',
    category: 'Full-Stack · GenAI',
    description: 'AI learning platform that auto-generates courses with rich media, interactive quizzes, flashcards, auth, and payments.',
    metric: 'Personal',
    stack: ['React', 'Node.js', 'MongoDB', 'Docker', 'AWS'],
    url: 'https://gksage.com',
    linkLabel: 'Visit Site',
    isPersonal: true,
  },
  {
    name: 'Student Tribe Platform',
    category: 'Mobile App',
    description: 'Cross-platform Flutter app for student internships, events, and networking reaching 100K downloads.',
    metric: '100K downloads',
    stack: ['Flutter', 'Firebase', 'GetX', 'REST API'],
    url: 'https://studenttribe.in/',
    linkLabel: 'Visit Site',
    featured: true,
  },
  {
    name: 'Ecollat — Invoice Management',
    category: 'Mobile App',
    description: 'Cross-platform SaaS invoice manager trusted by enterprise teams with 100% crash-free sessions.',
    metric: '100% crash-free',
    stack: ['Flutter', 'Bloc', 'Firebase', 'Hive'],
    url: 'https://www.ecollat.com/',
    linkLabel: 'Visit Site',
  },
  {
    name: 'ZBills.in — Salon Management',
    category: 'Web App',
    description: 'All-in-one booking, inventory, and client management web app for beauty and wellness businesses.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    url: 'https://zbills.in',
    linkLabel: 'Visit Site',
  },
  {
    name: 'Mira AI — Real Estate RAG',
    category: 'AI Assistant',
    description: 'Conversational property search assistant powered by RAG, LangChain.js, and Google Gemini.',
    stack: ['LangChain.js', 'Gemini', 'React', 'Node.js'],
    url: 'https://github.com/Ankitkj1999/mira-ai',
    linkLabel: 'GitHub',
    isPersonal: true,
  },
  {
    name: 'Typing Test CLI',
    category: 'CLI Tool',
    description: 'Terminal typing speed tester written in Go with real-time WPM, CPM, and accuracy feedback.',
    stack: ['Go', 'CLI'],
    url: 'https://github.com/Ankitkj1999/typingTest',
    linkLabel: 'GitHub',
    isPersonal: true,
  },
  {
    name: 'GK Sage Quiz & Admin Suite',
    category: 'Mobile + Web',
    description: 'Offline-first quiz app (Flutter + Drift DB) paired with a Firebase-backed admin dashboard.',
    stack: ['Flutter', 'Dart', 'Drift DB', 'Firebase'],
    url: 'https://github.com/Ankitkj1999/gk-sage-app',
    linkLabel: 'GitHub',
    isPersonal: true,
  },
  {
    name: 'Maths Tricks Pro',
    category: 'Mobile App',
    description: 'Offline-first Flutter reference app for mental math shortcuts published on Google Play.',
    stack: ['Flutter', 'Dart'],
    url: 'https://github.com/Ankitkj1999/math_tricks_pro',
    linkLabel: 'GitHub',
    isPersonal: true,
  },
];

export const LINKS: LinkItem[] = [
  {
    name: 'Latest Resume',
    handle: 'PDF · Updated Dec 2026',
    description: 'One-page ATS-friendly Data Engineer resume',
    url: 'https://ankitkj1999.github.io/Ankit_Kumar_Resume.pdf',
    icon: 'resume',
    group: 'Hiring & Core',
    primary: true,
  },
  {
    name: 'LinkedIn',
    handle: 'in/ankitkj1999',
    description: 'Work history, recommendations, and direct messages',
    url: 'https://www.linkedin.com/in/ankitkj1999/',
    icon: 'linkedin',
    group: 'Hiring & Core',
    primary: true,
  },
  {
    name: 'Email',
    handle: 'ankit.k.j1999@gmail.com',
    description: 'Best way to reach me for roles & collaborations',
    url: 'mailto:ankit.k.j1999@gmail.com',
    icon: 'mail',
    group: 'Hiring & Core',
    primary: true,
  },
  {
    name: 'Portfolio Home',
    handle: 'ankitkj1999.github.io',
    description: 'Flagship systems, OSS PRs, and career timeline',
    url: 'https://ankitkj1999.github.io/',
    icon: 'portfolio',
    group: 'Hiring & Core',
  },
  {
    name: 'GitHub',
    handle: '@Ankitkj1999',
    description: '128+ repos · Apache Iceberg, dbt & Ibis PRs',
    url: 'https://github.com/Ankitkj1999',
    icon: 'github',
    group: 'Code & Data',
  },
  {
    name: 'DataPathSala',
    handle: 'Rank #4 · Grandmaster',
    description: '301 / 439 data engineering problems solved',
    url: 'https://datapathsala.com/u/Ankit_Kumar_1999',
    icon: 'database',
    group: 'Code & Data',
  },
  {
    name: 'CodeWars',
    handle: '@Ankitkj1999',
    description: 'Algorithmic kata & problem-solving practice',
    url: 'https://www.codewars.com/users/Ankitkj1999',
    icon: 'codewars',
    group: 'Code & Data',
  },
  {
    name: 'GeeksforGeeks',
    handle: '65+ articles · 7M+ views',
    description: 'Published technical articles and tutorials',
    url: 'https://www.geeksforgeeks.org/profile/ankit_kumar_?tab=articles',
    icon: 'gfg',
    group: 'Writing & Practice',
  },
  {
    name: 'Hashnode',
    handle: '@ankitkj1999',
    description: 'Engineering notes and backend deep-dives',
    url: 'https://hashnode.com/@ankitkj1999',
    icon: 'hashnode',
    group: 'Writing & Practice',
  },
  {
    name: 'X / Twitter',
    handle: '@Ankitkj1999',
    description: 'Short notes on data engineering & open source',
    url: 'https://twitter.com/Ankitkj1999',
    icon: 'twitter',
    group: 'Direct & Social',
  },
  {
    name: 'WhatsApp',
    handle: 'Quick message',
    description: 'Direct chat link for fast coordination',
    url: 'https://wa.link/ve17w9',
    icon: 'whatsapp',
    group: 'Direct & Social',
  },
  {
    name: 'Google Play',
    handle: 'Community Console · 8 apps',
    description: 'Side-project Android apps: LPU Notes & 7 multilingual GK quiz apps',
    url: 'https://play.google.com/store/apps/developer?id=Community+Console',
    icon: 'play',
    group: 'Direct & Social',
  },
];

export const TOUR_STEPS = [
  { id: 'hero', label: 'Overview' },
  { id: 'systems', label: 'Systems' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'experience', label: 'Experience' },
  { id: 'writing', label: 'Writing & Builds' },
  { id: 'contact', label: 'Contact' },
] as const;
