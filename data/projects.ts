export type Project = {
  id: string
  title: string
  tagline: string
  summary: string
  description: string
  youtubeId: string | null        // YouTube video ID (null = no video yet)
  youtubeLabel: string            // Button label text
  githubUrl: string | null
  liveUrl: string | null
  tags: string[]
  category: 'web' | 'mobile' | 'cloud' | 'api' | 'automation'
  year: string
  status: 'completed' | 'in-progress' | 'archived'
  highlights: string[]
  color: string
}

export const PROJECTS: Project[] = [
  {
    id: 'dynamics-365-app',
    title: 'Dynamics 365 Plugin Suite',
    tagline: 'Enterprise CRM automation with C# and Microsoft Dataverse',
    summary:
      'A suite of custom C# plugins and canvas apps built on Microsoft Dynamics 365 and Dataverse. Automated complex business workflows and replaced brittle legacy PowerApps flows with robust Power Automate pipelines.',
    description:
      'During my time at Skills Org, I led a major rewrite of their Dynamics 365 environment. This involved designing and building custom C# plugins that hook into the Dataverse event pipeline, dynamic JavaScript-driven UI components in PowerApps, and a full migration from legacy PowerApps flows to Power Automate. The project reduced manual processing time significantly and resolved several critical user-facing bugs.',
    youtubeId: null,
    youtubeLabel: 'Watch Demo',
    githubUrl: null,
    liveUrl: null,
    tags: ['C#', 'Dynamics 365', 'PowerApps', 'Power Automate', 'Microsoft Dataverse', 'JavaScript'],
    category: 'automation',
    year: '2023',
    status: 'completed',
    highlights: [
      'Custom C# plugins integrated with Dataverse event pipeline',
      'Migrated 15+ legacy PowerApps flows to Power Automate',
      'Dynamic JavaScript UI components for a richer canvas app experience',
      'Resolved critical user-facing issues impacting daily operations',
    ],
    color: '#00d4ff',
  },
  {
    id: 'react-native-mobile-app',
    title: 'Cross-Platform Mobile App',
    tagline: 'React Native mobile app with Flask API backend',
    summary:
      'A full cross-platform mobile application built with React Native at NeuralTech Ltd. Paired with a Flask REST API backend handling authentication, data persistence, and business logic.',
    description:
      'Built as part of my role at NeuralTech Ltd, this project involved developing a production-ready mobile app in React Native targeting both iOS and Android. The backend API was built using Flask with Python, exposing RESTful endpoints consumed by the mobile client. Focus areas included offline support, smooth navigation, and a clean component architecture.',
    youtubeId: null,
    youtubeLabel: 'Watch Demo',
    githubUrl: null,
    liveUrl: null,
    tags: ['React Native', 'Flask', 'Python', 'REST API', 'iOS', 'Android'],
    category: 'mobile',
    year: '2025',
    status: 'completed',
    highlights: [
      'Cross-platform iOS & Android with a single React Native codebase',
      'Flask REST API with authentication and data endpoints',
      'Offline-first architecture with local state sync',
      'Clean component structure for maintainability',
    ],
    color: '#39d353',
  },
  {
    id: 'aspnet-web-api',
    title: 'ASP.NET MVC Web API + CI/CD',
    tagline: 'Production Web API with full CI/CD pipeline on Azure DevOps',
    summary:
      'A robust Web API built in C# on ASP.NET MVC with a complete CI/CD pipeline configured in Azure DevOps. Delivered at CTARS to automate deployments and improve reliability of critical client-facing services.',
    description:
      'At CTARS I designed and implemented a Web API to replace manual data processes around client price lists. The API was built in C# using ASP.NET MVC, backed by SQL Server, and fully integrated into an Azure DevOps CI/CD pipeline for automated build, test, and deployment. I also delivered Level 2 support and wrote SQL reports for system analysis during this role.',
    youtubeId: null,
    youtubeLabel: 'Watch Demo',
    githubUrl: null,
    liveUrl: null,
    tags: ['C#', 'ASP.NET MVC', 'SQL Server', 'Azure DevOps', 'CI/CD', 'TypeScript'],
    category: 'api',
    year: '2022',
    status: 'completed',
    highlights: [
      'Full REST Web API in C# resolving critical client price list issues',
      'Azure DevOps CI/CD pipeline — build, test, deploy automation',
      'SQL Server reports for operational system analysis',
      'TypeScript front-end integration with the MVC stack',
    ],
    color: '#a78bfa',
  },
  {
    id: 'brilliance-dotnet-features',
    title: '.NET 6 Feature Development',
    tagline: 'Feature build and unit test rewrite on a fintech .NET 6 platform',
    summary:
      'At Brilliance Financial Tech I built and tested new features on a .NET 6 platform using Entity Framework Core and SQL Server, and led a systematic rewrite of the legacy unit test suite.',
    description:
      'Working in a cross-functional team alongside QA engineers and project managers, I contributed feature development on a financial technology platform running .NET 6, EF Core, and SQL Server. A key deliverable was the rewrite of an outdated unit test suite — systematically replacing fragile tests with clean, reference-aligned implementations to improve confidence and build stability.',
    youtubeId: null,
    youtubeLabel: 'Watch Demo',
    githubUrl: null,
    liveUrl: null,
    tags: ['.NET 6', 'EF Core', 'SQL Server', 'C#', 'Unit Testing', 'Fintech'],
    category: 'api',
    year: '2022',
    status: 'completed',
    highlights: [
      'Feature development on a live fintech platform',
      'Rewrote full legacy unit test suite from scratch',
      'Collaborated with QA, PMs, and senior devs in sprint workflow',
      'EF Core migrations and SQL Server query optimisation',
    ],
    color: '#ff8c42',
  },
  {
    id: 'troydon-portfolio-site',
    title: 'Personal Portfolio Website',
    tagline: 'Next.js 14 App Router portfolio deployed on Azure App Service',
    summary:
      'This very website — a dark-themed developer portfolio built with Next.js 14 App Router, TypeScript, and Tailwind CSS. Deployed and hosted on Azure App Service at troydonportfolio.azurewebsites.net.',
    description:
      'Designed and built from scratch as both a portfolio piece and a demonstration of modern frontend skills. Features a terminal-style hero, animated skill bars, scroll-triggered reveals, custom dual cursor, and fully responsive layout. Deployed via Azure App Service using a manual CI workflow. The project shows proficiency across the full frontend stack and cloud deployment.',
    youtubeId: null,
    youtubeLabel: 'Watch Walkthrough',
    githubUrl: 'https://github.com/TroydonAnaboIic',
    liveUrl: 'https://troydonportfolio.azurewebsites.net',
    tags: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Azure App Service', 'React'],
    category: 'web',
    year: '2025',
    status: 'completed',
    highlights: [
      'Next.js 14 App Router with full TypeScript',
      'Dark tech aesthetic with custom cursor & scroll animations',
      'Deployed to Azure App Service',
      'Fully mobile responsive with hamburger nav',
    ],
    color: '#00d4ff',
  },
  {
    id: 'aws-cloud-project',
    title: 'AWS Cloud Infrastructure Project',
    tagline: 'Serverless architecture on AWS — Lambda, S3, API Gateway',
    summary:
      'A personal cloud project demonstrating AWS architecture skills earned through the AWS Certified Cloud Practitioner and SysOps Administrator certifications. Serverless functions, S3 storage, and API Gateway.',
    description:
      'To complement my AWS certifications, I built a hands-on cloud project using AWS Lambda for serverless compute, S3 for storage, API Gateway for HTTP endpoints, and IAM for secure role management. The project served as a practical reinforcement of the SysOps and Cloud Practitioner material and explored patterns for cost-efficient, scalable cloud architectures.',
    youtubeId: null,
    youtubeLabel: 'Watch Demo',
    githubUrl: 'https://github.com/TroydonAnaboIic',
    liveUrl: null,
    tags: ['AWS Lambda', 'S3', 'API Gateway', 'IAM', 'Serverless', 'Python'],
    category: 'cloud',
    year: '2024',
    status: 'completed',
    highlights: [
      'Serverless Lambda functions triggered via API Gateway',
      'S3 bucket storage with IAM permission policies',
      'Cost-optimised architecture aligned with AWS Well-Architected Framework',
      'Practical application of SysOps Administrator exam material',
    ],
    color: '#ff8c42',
  },
]

export const CATEGORIES = [
  { value: 'all', label: 'All Projects' },
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'api', label: 'API / Backend' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'automation', label: 'Automation' },
]
