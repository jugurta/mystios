export type ServiceId = 'web' | 'mobile' | 'ai' | 'deployment' | 'cloud' | 'architecture'

export interface CompanyServiceItem {
  id: ServiceId
  icon: string
  titleKey: string
  shortDescKey: string
  longDescKey: string
  deliverablesKeys: string[]
  useCasesKeys: string[]
  tags: string[]
  stack: string[]
}

export interface ClientReference {
  id: string
  name: string
  logo: string
  sectorKey: string
  period: string
}

export const companyProfileData = {
  name: 'MYSTIOS',
  legalName: 'MYSTIOS SARL',
  legalForm: 'SARL',
  siren: '999 336 241',
  siret: '999 336 241 00016',
  rcs: 'Paris',
  vat: 'FR53 999 336 241',
  registeredAddress: '14 Rue de Bausset, 75015 Paris, France',
  operatingBase: 'Lille & Paris, France · Remote',
  pappersUrl: 'https://www.pappers.fr/entreprise/mystios-999336241'
}

export const companyServicesData: CompanyServiceItem[] = [
  {
    id: 'web',
    icon: 'i-lucide-globe',
    titleKey: 'services.web.title',
    shortDescKey: 'services.web.desc',
    longDescKey: 'company.services.web.long',
    deliverablesKeys: [
      'company.services.web.d1',
      'company.services.web.d2',
      'company.services.web.d3',
      'company.services.web.d4'
    ],
    useCasesKeys: [
      'company.services.web.u1',
      'company.services.web.u2',
      'company.services.web.u3'
    ],
    tags: ['Nuxt / Vue', 'React', 'Full-Stack'],
    stack: ['Nuxt 4', 'Vue 3', 'React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL', 'OpenAPI']
  },
  {
    id: 'mobile',
    icon: 'i-lucide-smartphone',
    titleKey: 'company.services.mobile.title',
    shortDescKey: 'company.services.mobile.short',
    longDescKey: 'company.services.mobile.long',
    deliverablesKeys: [
      'company.services.mobile.d1',
      'company.services.mobile.d2',
      'company.services.mobile.d3',
      'company.services.mobile.d4'
    ],
    useCasesKeys: [
      'company.services.mobile.u1',
      'company.services.mobile.u2',
      'company.services.mobile.u3'
    ],
    tags: ['Android / iOS', 'Kotlin', 'Offline-First'],
    stack: ['Kotlin', 'Jetpack Compose', 'Android SDK', 'Cross-Platform', 'REST / GraphQL', 'Firebase', 'Store CI/CD']
  },
  {
    id: 'ai',
    icon: 'i-lucide-sparkles',
    titleKey: 'company.services.ai.title',
    shortDescKey: 'company.services.ai.short',
    longDescKey: 'company.services.ai.long',
    deliverablesKeys: [
      'company.services.ai.d1',
      'company.services.ai.d2',
      'company.services.ai.d3',
      'company.services.ai.d4'
    ],
    useCasesKeys: [
      'company.services.ai.u1',
      'company.services.ai.u2',
      'company.services.ai.u3'
    ],
    tags: ['LLM & Agents', 'RAG Pipelines', 'MCP / Tools'],
    stack: ['OpenAI / Gemini / Claude', 'RAG & pgvector', 'MCP & Tool Use', 'Spring AI / Python', 'Evals & Guardrails', 'Structured Outputs']
  },
  {
    id: 'deployment',
    icon: 'i-lucide-rocket',
    titleKey: 'company.services.deployment.title',
    shortDescKey: 'company.services.deployment.short',
    longDescKey: 'company.services.deployment.long',
    deliverablesKeys: [
      'company.services.deployment.d1',
      'company.services.deployment.d2',
      'company.services.deployment.d3',
      'company.services.deployment.d4'
    ],
    useCasesKeys: [
      'company.services.deployment.u1',
      'company.services.deployment.u2',
      'company.services.deployment.u3'
    ],
    tags: ['CI/CD', 'Docker', 'Zero-Downtime'],
    stack: ['GitLab CI/CD', 'GitHub Actions', 'Docker', 'SonarQube', 'ArchUnit', 'Liquibase', 'Testcontainers']
  },
  {
    id: 'cloud',
    icon: 'i-lucide-cloud',
    titleKey: 'company.services.cloud.title',
    shortDescKey: 'company.services.cloud.short',
    longDescKey: 'company.services.cloud.long',
    deliverablesKeys: [
      'company.services.cloud.d1',
      'company.services.cloud.d2',
      'company.services.cloud.d3',
      'company.services.cloud.d4'
    ],
    useCasesKeys: [
      'company.services.cloud.u1',
      'company.services.cloud.u2',
      'company.services.cloud.u3'
    ],
    tags: ['GCP & AWS', 'Terraform IaC', 'Kubernetes'],
    stack: ['Google Cloud (GCP)', 'Terraform', 'Kubernetes (GKE)', 'Cloud SQL', 'Datadog APM', 'OpenTelemetry', 'Secret Manager']
  },
  {
    id: 'architecture',
    icon: 'i-lucide-layers',
    titleKey: 'company.services.architecture.title',
    shortDescKey: 'company.services.architecture.short',
    longDescKey: 'company.services.architecture.long',
    deliverablesKeys: [
      'company.services.architecture.d1',
      'company.services.architecture.d2',
      'company.services.architecture.d3',
      'company.services.architecture.d4'
    ],
    useCasesKeys: [
      'company.services.architecture.u1',
      'company.services.architecture.u2',
      'company.services.architecture.u3'
    ],
    tags: ['Hexagonal & DDD', 'WebFlux & Kafka', 'API-First'],
    stack: ['Java 21', 'Spring Boot 3/4', 'Spring WebFlux', 'Apache Kafka', 'Hexagonal / Clean', 'Redis', 'Gravitee', 'GraphQL']
  }
]

export const clientReferencesData: ClientReference[] = [
  {
    id: 'kiabi',
    name: 'KIABI',
    logo: '/images/companies/kiabi.webp',
    sectorKey: 'company.clients.kiabi',
    period: '2026 — Present'
  },
  {
    id: 'decathlon',
    name: 'Decathlon',
    logo: '/images/companies/decathlon.webp',
    sectorKey: 'company.clients.decathlon',
    period: '2024 — 2026'
  },
  {
    id: 'leroymerlin',
    name: 'Leroy Merlin',
    logo: '/images/companies/leroymerlin.webp',
    sectorKey: 'company.clients.leroymerlin',
    period: '2023 — 2024'
  },
  {
    id: 'adeo',
    name: 'Adeo',
    logo: '/images/companies/adeo.webp',
    sectorKey: 'company.clients.adeo',
    period: '2020 — 2023'
  },
  {
    id: 'spikeelabs',
    name: 'SpikeeLabs',
    logo: '/images/companies/spikeelabs.webp',
    sectorKey: 'company.clients.spikeelabs',
    period: '2018 — 2020'
  },
  {
    id: 'soprasteria',
    name: 'Sopra Steria',
    logo: '/images/companies/soprasteria.webp',
    sectorKey: 'company.clients.soprasteria',
    period: '2018'
  }
]
