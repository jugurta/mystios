export type SilhouetteStyle =
  | 'campus'
  | 'corporate'
  | 'cloud'
  | 'retail'
  | 'home'
  | 'stadium'
  | 'fashion'
  | 'citadel'

export interface ZonePalette {
  skyTop: string
  skyMid: string
  skyBottom: string
  sunColor: string
  farSilhouette: string
  midSilhouette: string
  accent: string
  silhouetteStyle: SilhouetteStyle
}

export interface GameZone {
  id: string
  label: string
  period: string
  startX: number
  endX: number
  kind: 'studies' | 'experience' | 'summit'
  backgroundImage?: string
  palette: ZonePalette
}

export interface GamePlatform {
  x: number
  y: number
  width: number
  height: number
  isGround?: boolean
}

export interface GameCollectible {
  id: string
  label: string
  iconKey: string
  x: number
  y: number
  zoneId: string
}

export interface GameMilestone {
  id: string
  zoneId: string
  x: number
  y: number
  kind: 'studies' | 'experience' | 'summit'
  experienceId?: string
  title: string
  subtitle: string
  period: string
}

export const WORLD_WIDTH = 7200
export const WORLD_HEIGHT = 560
export const GROUND_Y = 460
export const SUMMIT_FLAG_X = 6860

export const gameZones: GameZone[] = [
  {
    id: 'studies',
    label: 'UBO Brest',
    period: '2016 — 2018',
    startX: 0,
    endX: 850,
    kind: 'studies',
    backgroundImage: '/images/game/ubo.webp',
    palette: {
      skyTop: '#0c2340',
      skyMid: '#0369a1',
      skyBottom: '#7dd3fc',
      sunColor: '#e0f2fe',
      farSilhouette: '#1e3a5f',
      midSilhouette: '#0f294a',
      accent: '#38bdf8',
      silhouetteStyle: 'campus'
    }
  },
  {
    id: 'sopra',
    label: 'Sopra Steria',
    period: '03-2018 — 09-2018',
    startX: 850,
    endX: 1650,
    kind: 'experience',
    backgroundImage: '/images/game/sopra.webp',
    palette: {
      skyTop: '#450a0a',
      skyMid: '#b91c1c',
      skyBottom: '#fb923c',
      sunColor: '#ffedd5',
      farSilhouette: '#7f1d1d',
      midSilhouette: '#4c0519',
      accent: '#ef4444',
      silhouetteStyle: 'corporate'
    }
  },
  {
    id: 'spikeelabs',
    label: 'SpikeeLabs',
    period: '09-2018 — 01-2020',
    startX: 1650,
    endX: 2550,
    kind: 'experience',
    backgroundImage: '/images/game/spikee.webp',
    palette: {
      skyTop: '#2e1065',
      skyMid: '#6d28d9',
      skyBottom: '#c4b5fd',
      sunColor: '#f5f3ff',
      farSilhouette: '#4c1d95',
      midSilhouette: '#2e1065',
      accent: '#8b5cf6',
      silhouetteStyle: 'cloud'
    }
  },
  {
    id: 'adeo',
    label: 'Adeo',
    period: '01-2020 — 10-2023',
    startX: 2550,
    endX: 3650,
    kind: 'experience',
    backgroundImage: '/images/game/adeo.webp',
    palette: {
      skyTop: '#022c22',
      skyMid: '#047857',
      skyBottom: '#6ee7b7',
      sunColor: '#ecfdf5',
      farSilhouette: '#065f46',
      midSilhouette: '#064e3b',
      accent: '#10b981',
      silhouetteStyle: 'retail'
    }
  },
  {
    id: 'leroymerlin',
    label: 'Leroy Merlin · MYSTIOS',
    period: '10-2023 — 10-2024',
    startX: 3650,
    endX: 4550,
    kind: 'experience',
    backgroundImage: '/images/game/leroymerlin.webp',
    palette: {
      skyTop: '#14532d',
      skyMid: '#4d7c0f',
      skyBottom: '#bef264',
      sunColor: '#f7fee7',
      farSilhouette: '#365314',
      midSilhouette: '#1a2e05',
      accent: '#78be20',
      silhouetteStyle: 'home'
    }
  },
  {
    id: 'decathlon',
    label: 'Decathlon · MYSTIOS',
    period: '10-2024 — 03-2026',
    startX: 4550,
    endX: 5550,
    kind: 'experience',
    backgroundImage: '/images/game/dkt.webp',
    palette: {
      skyTop: '#172554',
      skyMid: '#0082c3',
      skyBottom: '#7dd3fc',
      sunColor: '#e0f2fe',
      farSilhouette: '#1e3a8a',
      midSilhouette: '#0f172a',
      accent: '#0082c3',
      silhouetteStyle: 'stadium'
    }
  },
  {
    id: 'kiabi',
    label: 'KIABI · MYSTIOS',
    period: '03-2026 — Present',
    startX: 5550,
    endX: 6500,
    kind: 'experience',
    backgroundImage: '/images/game/kiabi.webp',
    palette: {
      skyTop: '#1e1b4b',
      skyMid: '#1d4ed8',
      skyBottom: '#f472b6',
      sunColor: '#fce7f3',
      farSilhouette: '#312e81',
      midSilhouette: '#1e1b4b',
      accent: '#3b82f6',
      silhouetteStyle: 'fashion'
    }
  },
  {
    id: 'summit',
    label: 'MYSTIOS Summit',
    period: 'Now & Next',
    startX: 6500,
    endX: WORLD_WIDTH,
    kind: 'summit',
    palette: {
      skyTop: '#3b1d5e',
      skyMid: '#9d4edd',
      skyBottom: '#f59e0b',
      sunColor: '#fde68a',
      farSilhouette: '#5b326e',
      midSilhouette: '#3b1e4d',
      accent: '#f97316',
      silhouetteStyle: 'citadel'
    }
  }
]

// Continuous safe ground (no bottomless pits) + reachable raised illustrated platforms
export const gamePlatforms: GamePlatform[] = [
  { x: 0, y: GROUND_Y, width: WORLD_WIDTH, height: WORLD_HEIGHT - GROUND_Y, isGround: true },

  // Zone 1: Studies (0..850)
  { x: 260, y: 375, width: 160, height: 22 },
  { x: 520, y: 320, width: 150, height: 22 },

  // Zone 2: Sopra Steria (850..1650)
  { x: 960, y: 370, width: 170, height: 22 },
  { x: 1220, y: 295, width: 180, height: 22 },

  // Zone 3: SpikeeLabs (1650..2550)
  { x: 1770, y: 365, width: 160, height: 22 },
  { x: 2010, y: 285, width: 170, height: 22 },
  { x: 2260, y: 355, width: 160, height: 22 },

  // Zone 4: Adeo (2550..3650)
  { x: 2680, y: 370, width: 180, height: 22 },
  { x: 2950, y: 280, width: 200, height: 22 },
  { x: 3240, y: 330, width: 170, height: 22 },
  { x: 3440, y: 245, width: 140, height: 22 },

  // Zone 5: Leroy Merlin (3650..4550)
  { x: 3790, y: 360, width: 180, height: 22 },
  { x: 4050, y: 275, width: 190, height: 22 },
  { x: 4310, y: 355, width: 160, height: 22 },

  // Zone 6: Decathlon (4550..5550)
  { x: 4680, y: 365, width: 180, height: 22 },
  { x: 4950, y: 285, width: 190, height: 22 },
  { x: 5220, y: 220, width: 160, height: 22 },
  { x: 5360, y: 345, width: 140, height: 22 },

  // Zone 7: KIABI (5550..6500)
  { x: 5690, y: 365, width: 180, height: 22 },
  { x: 5950, y: 285, width: 190, height: 22 },
  { x: 6220, y: 355, width: 160, height: 22 },

  // Zone 8: Summit steps (6500..7200)
  { x: 6580, y: 400, width: 130, height: 22 },
  { x: 6720, y: 340, width: 280, height: 22 }
]

export const gameMilestones: GameMilestone[] = [
  {
    id: 'milestone-studies',
    zoneId: 'studies',
    x: 420,
    y: GROUND_Y,
    kind: 'studies',
    title: 'Master CS',
    subtitle: 'University of West Brittany',
    period: '2016 — 2018'
  },
  {
    id: 'milestone-sopra',
    zoneId: 'sopra',
    x: 1180,
    y: GROUND_Y,
    kind: 'experience',
    experienceId: 'consultant-backend',
    title: 'Sopra Steria',
    subtitle: 'Backend Consultant',
    period: '03-2018 — 09-2018'
  },
  {
    id: 'milestone-spikeelabs',
    zoneId: 'spikeelabs',
    x: 2090,
    y: GROUND_Y,
    kind: 'experience',
    experienceId: 'spikeelabs',
    title: 'SpikeeLabs',
    subtitle: 'Backend Developer',
    period: '09-2018 — 01-2020'
  },
  {
    id: 'milestone-adeo',
    zoneId: 'adeo',
    x: 3060,
    y: GROUND_Y,
    kind: 'experience',
    experienceId: 'adeo-jao',
    title: 'Adeo',
    subtitle: 'Lead Backend',
    period: '01-2020 — 10-2023'
  },
  {
    id: 'milestone-leroymerlin',
    zoneId: 'leroymerlin',
    x: 4090,
    y: GROUND_Y,
    kind: 'experience',
    experienceId: 'leroymerlin',
    title: 'Leroy Merlin',
    subtitle: 'Tech Lead · MYSTIOS',
    period: '10-2023 — 10-2024'
  },
  {
    id: 'milestone-decathlon',
    zoneId: 'decathlon',
    x: 5040,
    y: GROUND_Y,
    kind: 'experience',
    experienceId: 'decathlon',
    title: 'Decathlon',
    subtitle: 'Backend · MYSTIOS',
    period: '10-2024 — 03-2026'
  },
  {
    id: 'milestone-kiabi',
    zoneId: 'kiabi',
    x: 6010,
    y: GROUND_Y,
    kind: 'experience',
    experienceId: 'kiabi',
    title: 'KIABI',
    subtitle: 'Fullstack · MYSTIOS',
    period: '03-2026 — Present'
  },
  {
    id: 'milestone-summit',
    zoneId: 'summit',
    x: SUMMIT_FLAG_X,
    y: 340,
    kind: 'summit',
    title: 'MYSTIOS',
    subtitle: 'Summit Reached',
    period: 'Now & Next'
  }
]

export const gameCollectibles: GameCollectible[] = [
  // Studies
  { id: 'tech-algo', label: 'Algorithms', iconKey: 'algo', x: 340, y: 330, zoneId: 'studies' },
  { id: 'tech-java-core', label: 'Java', iconKey: 'java', x: 595, y: 275, zoneId: 'studies' },
  { id: 'tech-git', label: 'Git', iconKey: 'git', x: 740, y: 412, zoneId: 'studies' },

  // Sopra Steria
  { id: 'tech-spring', label: 'Spring', iconKey: 'spring', x: 1045, y: 325, zoneId: 'sopra' },
  { id: 'tech-python', label: 'Python', iconKey: 'python', x: 1310, y: 250, zoneId: 'sopra' },
  { id: 'tech-sql', label: 'SQL', iconKey: 'sql', x: 1490, y: 412, zoneId: 'sopra' },
  { id: 'tech-linux', label: 'Linux', iconKey: 'linux', x: 1580, y: 412, zoneId: 'sopra' },

  // SpikeeLabs
  { id: 'tech-spring-boot', label: 'Spring Boot', iconKey: 'spring', x: 1850, y: 320, zoneId: 'spikeelabs' },
  { id: 'tech-docker', label: 'Docker', iconKey: 'docker', x: 2095, y: 240, zoneId: 'spikeelabs' },
  { id: 'tech-k8s', label: 'Kubernetes', iconKey: 'kubernetes', x: 2340, y: 310, zoneId: 'spikeelabs' },
  { id: 'tech-terraform', label: 'Terraform', iconKey: 'terraform', x: 2460, y: 412, zoneId: 'spikeelabs' },

  // Adeo
  { id: 'tech-webflux', label: 'WebFlux', iconKey: 'webflux', x: 2770, y: 325, zoneId: 'adeo' },
  { id: 'tech-clean-arch', label: 'Clean Arch', iconKey: 'clean-arch', x: 3050, y: 235, zoneId: 'adeo' },
  { id: 'tech-hexagonal', label: 'Hexagonal', iconKey: 'hexagonal', x: 3325, y: 285, zoneId: 'adeo' },
  { id: 'tech-redis', label: 'Redis', iconKey: 'redis', x: 3510, y: 200, zoneId: 'adeo' },
  { id: 'tech-gcp', label: 'GCP', iconKey: 'gcp', x: 3560, y: 412, zoneId: 'adeo' },

  // Leroy Merlin
  { id: 'tech-openapi', label: 'OpenAPI', iconKey: 'openapi', x: 3880, y: 315, zoneId: 'leroymerlin' },
  { id: 'tech-archunit', label: 'ArchUnit', iconKey: 'archunit', x: 4145, y: 230, zoneId: 'leroymerlin' },
  { id: 'tech-datadog', label: 'Datadog', iconKey: 'datadog', x: 4390, y: 310, zoneId: 'leroymerlin' },
  { id: 'tech-tdd', label: 'TDD', iconKey: 'tdd', x: 4475, y: 412, zoneId: 'leroymerlin' },

  // Decathlon
  { id: 'tech-java21', label: 'Java 21', iconKey: 'java', x: 4770, y: 320, zoneId: 'decathlon' },
  { id: 'tech-kafka', label: 'Kafka', iconKey: 'kafka', x: 5045, y: 240, zoneId: 'decathlon' },
  { id: 'tech-kafka-connect', label: 'Kafka Connect', iconKey: 'kafka', x: 5300, y: 175, zoneId: 'decathlon' },
  { id: 'tech-bdd', label: 'BDD', iconKey: 'tdd', x: 5430, y: 300, zoneId: 'decathlon' },

  // KIABI
  { id: 'tech-sb4', label: 'Spring Boot 3/4', iconKey: 'spring', x: 5780, y: 320, zoneId: 'kiabi' },
  { id: 'tech-react', label: 'React', iconKey: 'react', x: 6045, y: 240, zoneId: 'kiabi' },
  { id: 'tech-postgres', label: 'PostgreSQL', iconKey: 'sql', x: 6300, y: 310, zoneId: 'kiabi' },
  { id: 'tech-gitlab-ci', label: 'GitLab CI', iconKey: 'gitlab', x: 6410, y: 412, zoneId: 'kiabi' },
  { id: 'tech-sonarqube', label: 'SonarQube', iconKey: 'sonarqube', x: 6645, y: 355, zoneId: 'summit' }
]
