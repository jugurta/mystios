export interface ExperienceItem {
  id: string
  roleKey: string
  company: string
  location: string
  period: string
  yearLabel: string
  logo?: string
  current?: boolean
  descriptionKey: string
  achievementsKeys: string[]
  technologies: string[]
  badge?: string
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'kiabi',
    roleKey: 'exp.kiabi.role',
    company: 'KIABI · via MYSTIOS',
    location: 'Lezennes, France',
    period: '03-2026 — Present',
    yearLabel: '2026',
    logo: '/images/companies/kiabi.webp',
    current: true,
    descriptionKey: 'exp.kiabi.desc',
    achievementsKeys: [
      'exp.kiabi.ach1',
      'exp.kiabi.ach2',
      'exp.kiabi.ach3',
      'exp.kiabi.ach4',
      'exp.kiabi.ach5'
    ],
    technologies: [
      'Java 17/21',
      'Spring Boot 3/4',
      'React',
      'PostgreSQL',
      'GitLab CI/CD',
      'SonarQube',
      'REST APIs',
      'Agile'
    ]
  },
  {
    id: 'decathlon',
    roleKey: 'exp.decathlon.role',
    company: 'Decathlon · via MYSTIOS',
    location: 'Lille, France',
    period: '10-2024 — 03-2026',
    yearLabel: '2024–2026',
    logo: '/images/companies/decathlon.webp',
    descriptionKey: 'exp.decathlon.desc',
    achievementsKeys: [
      'exp.decathlon.ach1',
      'exp.decathlon.ach2',
      'exp.decathlon.ach3',
      'exp.decathlon.ach4',
      'exp.decathlon.ach5'
    ],
    technologies: [
      'Java 21',
      'Spring Boot 3',
      'Spring WebFlux',
      'Apache Kafka',
      'Kafka Connect',
      'TDD / BDD',
      'CI/CD',
      'Performance Testing'
    ],
    badge: 'Freelance Backend'
  },
  {
    id: 'leroymerlin',
    roleKey: 'exp.leroymerlin.role',
    company: 'Leroy Merlin · via MYSTIOS',
    location: 'Lezennes, France',
    period: '10-2023 — 10-2024',
    yearLabel: '2023–2024',
    logo: '/images/companies/leroymerlin.webp',
    descriptionKey: 'exp.leroymerlin.desc',
    achievementsKeys: [
      'exp.leroymerlin.ach1',
      'exp.leroymerlin.ach2',
      'exp.leroymerlin.ach3',
      'exp.leroymerlin.ach4'
    ],
    technologies: [
      'Java 17/21',
      'Spring Boot 3',
      'Clean Architecture',
      'Hexagonal Architecture',
      'ArchUnit',
      'Git Hooks',
      'Datadog',
      'TDD',
      'REST APIs'
    ],
    badge: 'Freelance TechLead'
  },
  {
    id: 'adeo-jao',
    roleKey: 'exp.adeo.role',
    company: 'Adeo (Adeo Productions / Adeo Services) · via SII & Unis',
    location: 'Lille, France',
    period: '01-2020 — 10-2023',
    yearLabel: '2020–2023',
    logo: '/images/companies/adeo.webp',
    descriptionKey: 'exp.adeo.desc',
    achievementsKeys: [
      'exp.adeo.ach1',
      'exp.adeo.ach2',
      'exp.adeo.ach3',
      'exp.adeo.ach4'
    ],
    technologies: [
      'Java 17/21',
      'Spring Boot 3',
      'Spring WebFlux',
      'Clean Architecture',
      'Hexagonal Architecture',
      'Redis',
      'Docker',
      'Google Cloud (GCP)',
      'OpenAPI',
      'TDD'
    ],
    badge: 'Lead Backend'
  },
  {
    id: 'spikeelabs',
    roleKey: 'exp.spikeelabs.role',
    company: 'SpikeeLabs',
    location: 'Rennes, France',
    period: '09-2018 — 01-2020',
    yearLabel: '2018–2020',
    logo: '/images/companies/spikeelabs.webp',
    descriptionKey: 'exp.spikeelabs.desc',
    achievementsKeys: [
      'exp.spikeelabs.ach1',
      'exp.spikeelabs.ach2',
      'exp.spikeelabs.ach3'
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Microservices',
      'Kubernetes',
      'PostgreSQL',
      'Docker',
      'Terraform',
      'Datadog'
    ],
    badge: 'Backend Developer'
  },
  {
    id: 'consultant-backend',
    roleKey: 'exp.consulting.role',
    company: 'Sopra Steria',
    location: 'Rennes, France',
    period: '03-2018 — 09-2018',
    yearLabel: '2018',
    logo: '/images/companies/soprasteria.webp',
    descriptionKey: 'exp.consulting.desc',
    achievementsKeys: [
      'exp.consulting.ach1',
      'exp.consulting.ach2'
    ],
    technologies: [
      'Java',
      'Spring Framework',
      'Python',
      'SQL',
      'REST APIs',
      'Git',
      'Linux'
    ]
  }
]
