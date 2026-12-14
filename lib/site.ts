import { projects } from './projects'

export type Project = (typeof projects)[number]
export type Category = 'ai' | 'hardware' | 'web' | 'chain'

export const profile = {
  name: 'Diego V.',
  role: 'Software and AI engineer',
  location: 'Italy',
  since: 2018,
  email: '3dvolt.info@gmail.com',
  telegram: { handle: '@Voltpwr', url: 'https://t.me/Voltpwr' },
  linkedin: { url: 'https://www.linkedin.com/in/diego-voltolini/' },
  headline:
    'Software and AI engineer. I design and build backends, cloud infrastructure and production AI systems.',
}

export const years = new Date().getFullYear() - profile.since
export const projectCount = projects.length

export const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Telegram', value: profile.telegram.handle, href: profile.telegram.url },
  { label: 'LinkedIn', value: '', href: profile.linkedin.url },
]

export const categories: Record<Category, { label: string }> = {
  ai: { label: 'AI' },
  hardware: { label: 'Hardware & IoT' },
  web: { label: 'Web & cloud' },
  chain: { label: 'Blockchain' },
}

export const services: {
  slug: string
  title: string
  text: string
  category: Category
  tools: string[]
}[] = [
  {
    slug: 'ai',
    title: 'AI integration',
    text: 'Assistants that answer from your own documents and data, voice interfaces, and AI that runs directly on a device. Agentic workflows with Amazon Bedrock AgentCore and MCP.',
    category: 'ai',
    tools: ['RAG', 'LangChain', 'Bedrock AgentCore', 'MCP', 'Speech-to-text', 'OpenCV'],
  },
  {
    slug: 'web',
    title: 'Web & cloud',
    text: 'Dashboards, back-offices and APIs in Node.js, Vue, Angular and React. Backend services, data pipelines and cloud infrastructure on AWS and Azure, defined as code with Terraform.',
    category: 'web',
    tools: ['TypeScript', 'Python', 'Node.js', 'AWS', 'Azure', 'Terraform'],
  },
  {
    slug: 'blockchain',
    title: 'Blockchain',
    text: 'dApps and smart-contract integrations on Solana and EVM chains, including token rewards for IoT networks.',
    category: 'chain',
    tools: ['Solana', 'Rust', 'Web3'],
  },
]

/** Hardware is a passion, not a service: shown in its own section. */
export const passions: typeof services = [
  {
    slug: 'hardware',
    title: 'Hardware & IoT',
    text: 'Firmware and connected devices on Raspberry Pi, Arduino and ESP32, with LoRaWAN for long-range sensors.',
    category: 'hardware',
    tools: ['Raspberry Pi', 'ESP32', 'LoRaWAN', 'C++', 'Python'],
  },
  {
    slug: '3d',
    title: '3D modelling & printing',
    text: 'CAD models, enclosures and rapid prototypes, designed and printed in-house.',
    category: 'hardware',
    tools: ['CAD', '3D printing', 'Rapid prototyping'],
  },
]

export const aiCapabilities = [
  {
    title: 'Assistants on your own data',
    text: 'Chatbots that answer from your documents, knowledge base or database. RAG with LangChain and Azure OpenAI, vector retrieval on Azure AI Search and PostgreSQL.',
    tools: ['RAG', 'LangChain', 'Azure OpenAI', 'Azure AI Search', 'PostgreSQL'],
  },
  {
    title: 'Automation and agents',
    text: 'Language models connected to your tools: data ingestion, report generation and workflows that call your own APIs. Built on Amazon Bedrock AgentCore and MCP gateways for B2B SaaS.',
    tools: ['Bedrock AgentCore', 'MCP', 'Tool use', 'AWS'],
  },
  {
    title: 'Voice interfaces',
    text: 'Speech-to-text, summaries and voice assistants, from note-taking apps to hands-free devices.',
    tools: ['Speech-to-text', 'Summarisation', 'React Native'],
  },
  {
    title: 'AI inside the device',
    text: 'Computer vision, voice and sensor intelligence on Raspberry Pi and microcontrollers, in an enclosure designed and printed for it.',
    tools: ['Raspberry Pi', 'ESP32', 'OpenCV'],
  },
  {
    title: 'Models in production',
    text: 'Experiment tracking with MLflow, model serving with KServe, Docker deployment pipelines with OAuth and multi-factor authentication.',
    tools: ['MLflow', 'KServe', 'Docker'],
  },
]

export const skills = [
  { label: 'AI', items: ['Amazon Bedrock AgentCore', 'MCP', 'RAG', 'LangChain', 'LLM APIs', 'Azure OpenAI', 'Azure AI Search', 'MLflow', 'KServe', 'OpenCV'] },
  { label: 'Backend', items: ['Python', 'Node.js', 'TypeScript', 'JavaScript', 'Flask', 'REST APIs', 'WebSocket', 'C#', 'OAuth and MFA'] },
  { label: 'Cloud', items: ['AWS Lambda', 'S3', 'EC2', 'Step Functions', 'SNS', 'SQS', 'Microsoft Azure', 'Terraform'] },
  { label: 'Data', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL', 'Pandas', 'NumPy', 'Data pipelines', 'Message queues'] },
  { label: 'Operations', items: ['Docker', 'CI/CD', 'Monitoring', 'Linux', 'Windows Server', 'VMware'] },
  { label: 'Frontend', items: ['Angular', 'Vue.js', 'React', 'React Native', 'Electron'] },
  { label: 'Hardware', items: ['Raspberry Pi', 'Arduino', 'ESP32', 'LoRaWAN', 'C++', 'CAD', '3D printing'] },
]

export const experience: { period: string; title: string; points: string[] }[] = [
  {
    period: '2020 – today',
    title: 'Independent consultant: backend, cloud and AI',
    points: [
      'Requirements analysis, solution architecture, implementation and deployment, working directly with clients and founders.',
      'Agentic workflows for B2B SaaS with Amazon Bedrock AgentCore, MCP gateways, custom APIs and tools.',
      'AWS infrastructure for meteorological data pipelines with Lambda, S3, EC2 and Step Functions, managed with Terraform.',
      'Data ingestion from FTP and external APIs through AWS messaging services into MongoDB.',
      'Automated workflows replacing manual procedures for operational teams.',
    ],
  },
  {
    period: '2024 – 2026',
    title: 'AI software engineer',
    points: [
      'RAG applications with Python, LangChain and Azure OpenAI, with vector retrieval on Azure AI Search and PostgreSQL.',
      'Backend services in Python and Node.js with MongoDB and SQL, deployed on Microsoft Azure.',
      'Experiment tracking with MLflow and model deployment with KServe.',
      'Docker deployment pipelines, OAuth and multi-factor authentication, APIs integrated with Angular applications.',
    ],
  },
  {
    period: '2023 – 2024',
    title: 'Full-stack software consultant',
    points: [
      'Requirements analysis, software architecture, technical feasibility and system integration with client teams.',
      'Backend applications and services in Python, Node.js, MongoDB and SQL.',
      'Cross-platform Electron desktop applications with PAdES and CAdES digital signatures.',
    ],
  },
  {
    period: '2019 – 2023',
    title: 'IT systems engineer and web developer',
    points: [
      'REST services and backends in Node.js with MongoDB and SQL, front-end features in Vue.js, C# desktop applications.',
      'Infrastructure and service monitoring, incident troubleshooting and on-call support.',
      'VMware and Microsoft Azure virtual machines, Microsoft 365 administration.',
    ],
  },
  {
    period: '2018',
    title: 'IT support and hardware repair',
    points: [
      'LAN, WAN and VPN troubleshooting, firewalls, Active Directory and Office 365.',
      'Diagnosis and repair of phones and PCs, data recovery, operating system installs and upgrades.',
    ],
  },
]

export function categoryOf(p: Project): Category {
  return p.category
}

/** Newest first */
export const projectsByDate = [...projects].reverse().sort((a, b) => b.year - a.year)

export const recentProjects = (n: number) => projectsByDate.slice(0, n)

export const aiProjects = projectsByDate.filter((p) => categoryOf(p) === 'ai')
