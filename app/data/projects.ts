export interface ProjectItem {
  id: string
  title: string
  category: 'enterprise' | 'open-source' | 'architecture'
  clientOrOrg?: string
  descriptionKey: string
  image?: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
  architectureHighlightsKey?: string
}

export const projectsData: ProjectItem[] = [
  {
    id: 'popi',
    title: 'POPI — Purchase Order Processing & Integration',
    category: 'enterprise',
    clientOrOrg: 'Adeo Productions',
    descriptionKey: 'projects.popi.desc',
    image: '/images/projects/popi.webp',
    technologies: [
      'Java 17',
      'Spring Boot 3',
      'Spring WebFlux',
      'Reactive',
      'Clean Architecture',
      'Redis',
      'OpenAPI',
      'Docker'
    ],
    featured: true,
    architectureHighlightsKey: 'projects.popi.highlights'
  },
  {
    id: 'sequoya',
    title: 'Sequoya — Multi-BU Catalog & Model Platform',
    category: 'enterprise',
    clientOrOrg: 'Adeo Services',
    descriptionKey: 'projects.sequoya.desc',
    image: '/images/projects/sequoya.webp',
    technologies: [
      'Java',
      'Spring Boot',
      'Hexagonal Architecture',
      'Domain-Driven Design',
      'MongoDB',
      'Redis Cache',
      'REST APIs'
    ],
    featured: true,
    architectureHighlightsKey: 'projects.sequoya.highlights'
  },
  {
    id: 'spikeelabs',
    title: 'spikeelabs — Cloud-Native Real-Time Billing',
    category: 'enterprise',
    clientOrOrg: 'SpikEELabs',
    descriptionKey: 'projects.spikeelabs.desc',
    image: '/images/projects/spikeelabs.webp',
    technologies: [
      'Java',
      'Spring Cloud',
      'Kubernetes',
      'Terraform',
      'PostgreSQL',
      'Microservices',
      'Datadog'
    ],
    featured: true,
    architectureHighlightsKey: 'projects.spikeelabs.highlights'
  },
  {
    id: 'cleanarchitecture',
    title: 'Spring Boot 3 Clean Architecture WebFlux',
    category: 'open-source',
    clientOrOrg: 'Open Source',
    descriptionKey: 'projects.cleanarchitecture.desc',
    technologies: [
      'Java 17',
      'Spring Boot 3',
      'Spring WebFlux',
      'Reactive Programming',
      'Clean Architecture',
      'JUnit 5',
      'Docker'
    ],
    githubUrl: 'https://github.com/jugurta/cleanarchitecture',
    featured: true,
    architectureHighlightsKey: 'projects.cleanarchitecture.highlights'
  },
  {
    id: 'hexagonal',
    title: 'Hexagonal Architecture Java Reference',
    category: 'architecture',
    clientOrOrg: 'Open Source',
    descriptionKey: 'projects.hexagonal.desc',
    technologies: [
      'Java',
      'Spring Framework',
      'Ports & Adapters',
      'Domain Isolation',
      'TDD',
      'Maven'
    ],
    githubUrl: 'https://github.com/jugurta/hexagonal',
    featured: false,
    architectureHighlightsKey: 'projects.hexagonal.highlights'
  },
  {
    id: 'apifirstapp',
    title: 'ApiFirstApp — OpenAPI Polymorphism & Validation',
    category: 'architecture',
    clientOrOrg: 'Open Source',
    descriptionKey: 'projects.apifirstapp.desc',
    technologies: [
      'Java 17',
      'Spring Boot 3',
      'OpenAPI Generator',
      'Polymorphism',
      'Custom Validation',
      'Contract-First'
    ],
    githubUrl: 'https://github.com/jugurta/apiFirstApp',
    featured: false,
    architectureHighlightsKey: 'projects.apifirstapp.highlights'
  }
]
