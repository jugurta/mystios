import { profileData } from '~/data/profile'
import { companyServicesData } from '~/data/company'
import { experiencesData, type ExperienceItem } from '~/data/experience'
import { projectsData, type ProjectItem } from '~/data/projects'
import { skillsData } from '~/data/skills'
import { certificationsData } from '~/data/certifications'
import { articlesData } from '~/data/articles'

export interface AssistantCard {
  title: string
  subtitle?: string
  description?: string
  badges?: string[]
  url?: string
  external?: boolean
}

export interface AssistantResponse {
  text: string
  cards?: AssistantCard[]
  followUps: string[]
}

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function defaultFollowUps(locale: 'en' | 'fr'): string[] {
  return locale === 'fr'
    ? [
        'Où travaille-t-il actuellement ?',
        'Quelle est sa stack principale ?',
        'Montre-moi ses projets clés'
      ]
    : [
        'Where does he work now?',
        'What is his main tech stack?',
        'Show me his key projects'
      ]
}

function experienceToCard(exp: ExperienceItem, t: (key: string) => string): AssistantCard {
  return {
    title: `${t(exp.roleKey)} — ${exp.company}`,
    subtitle: `${exp.period} · ${exp.location}`,
    description: t(exp.descriptionKey),
    badges: exp.technologies.slice(0, 6),
    url: '/#experience',
    external: false
  }
}

function projectToCard(project: ProjectItem, t: (key: string) => string): AssistantCard {
  const hasExternal = Boolean(project.githubUrl || project.liveUrl)
  return {
    title: project.title,
    subtitle: `${project.clientOrOrg || project.category} · ${project.category}`,
    description: t(project.descriptionKey),
    badges: project.technologies.slice(0, 6),
    url: project.githubUrl || project.liveUrl || '/projects',
    external: hasExternal
  }
}

const COMPANY_ALIASES: Array<{ id: string; terms: string[] }> = [
  { id: 'kiabi', terms: ['kiabi'] },
  { id: 'decathlon', terms: ['decathlon', 'dkt'] },
  { id: 'leroymerlin', terms: ['leroy merlin', 'leroymerlin', 'leroy'] },
  { id: 'adeo-jao', terms: ['adeo', 'sequoya', 'popi'] },
  { id: 'spikeelabs', terms: ['spikeelabs', 'spikee'] },
  { id: 'consultant-backend', terms: ['sopra', 'steria', 'sopra steria'] }
]

const TECH_TERMS = [
  { label: 'Java', terms: ['java'] },
  { label: 'Spring Boot', terms: ['spring boot', 'springboot', 'spring'] },
  { label: 'Spring WebFlux', terms: ['webflux', 'reactive', 'reactif'] },
  { label: 'Kafka', terms: ['kafka'] },
  { label: 'Redis', terms: ['redis'] },
  { label: 'PostgreSQL', terms: ['postgresql', 'postgres', 'sql'] },
  { label: 'MongoDB', terms: ['mongodb', 'mongo'] },
  { label: 'GCP', terms: ['gcp', 'google cloud'] },
  { label: 'Terraform', terms: ['terraform', 'iac'] },
  { label: 'Docker', terms: ['docker', 'container'] },
  { label: 'Kubernetes', terms: ['kubernetes', 'k8s'] },
  { label: 'React', terms: ['react'] },
  { label: 'Vue / Nuxt', terms: ['vue', 'nuxt'] },
  { label: 'TypeScript', terms: ['typescript', 'ts'] },
  { label: 'Python', terms: ['python'] },
  { label: 'GraphQL', terms: ['graphql', 'apollo'] },
  { label: 'OpenAPI', terms: ['openapi', 'swagger', 'api-first'] },
  { label: 'Datadog', terms: ['datadog'] },
  { label: 'SonarQube', terms: ['sonarqube', 'sonar'] },
  { label: 'Neo4j', terms: ['neo4j'] },
  { label: 'Liquibase', terms: ['liquibase'] },
  { label: 'Clean Architecture', terms: ['clean architecture', 'clean arch'] },
  { label: 'Hexagonal Architecture', terms: ['hexagonal', 'ports & adapters', 'ports and adapters'] },
  { label: 'TDD / BDD', terms: ['tdd', 'bdd', 'archunit'] }
]

function matchesWord(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(text)
}

export function generateAssistantReply(
  rawQuery: string,
  locale: 'en' | 'fr',
  t: (key: string) => string
): AssistantResponse {
  const q = normalize(rawQuery)
  const fr = locale === 'fr'

  if (!q) {
    return {
      text: fr
        ? `Posez-moi une question sur le parcours de ${profileData.name}, ses technologies, ses projets ou ses certifications.`
        : `Ask me anything about ${profileData.name}'s career, tech stack, projects, or certifications.`,
      followUps: defaultFollowUps(locale)
    }
  }

  // 1. Greetings
  if (/^(hi|hello|hey|yo|bonjour|salut|coucou|bonsoir)\b/.test(q) && q.split(/\s+/).length <= 4) {
    return {
      text: fr
        ? `Bonjour ! Je suis l'assistant du portfolio de ${profileData.name} (${profileData.title}, ${profileData.yearsOfExperience}+ ans d'expérience). Que souhaitez-vous savoir ?`
        : `Hi there! I'm the portfolio assistant for ${profileData.name} (${profileData.title}, ${profileData.yearsOfExperience}+ years of experience). What would you like to explore?`,
      followUps: fr
        ? ['Qui est Jugurtha ?', 'Où travaille-t-il actuellement ?', 'Montre-moi ses projets clés']
        : ['Who is Jugurtha?', 'Where does he work now?', 'Show me his key projects']
    }
  }

  // 2. Fun fact / boxing
  if (/(boxing|boxe|hobby|hobbies|fun fact|loisir|sport|passion)/.test(q)) {
    return {
      text: fr
        ? `Fait amusant : ${profileData.funFact} Sa devise : « ${profileData.quote} »`
        : `Fun fact: ${profileData.funFact} His motto: "${profileData.quote}"`,
      followUps: fr
        ? ['Qui est Jugurtha ?', 'Comment le contacter ?']
        : ['Who is Jugurtha?', 'How can I contact him?']
    }
  }

  // 2b. Recruiter / CV Summary export
  if (/(summarize|summary|synthese|resume|cv|pitch|recruiter|recruteur|fiche|java lead|brief|export)/.test(q)) {
    const currentExp = experiencesData.find(e => e.current) || experiencesData[0]!
    const topCerts = certificationsData.slice(0, 4).map(c => c.title).join(', ')
    const keyProjects = projectsData.filter(p => p.featured).map(p => p.title.split('—')[0]!.trim()).join(', ')
    const text = fr
      ? `**Synthèse Recruteur — ${profileData.name}**\n\n`
        + `• **Rôle :** ${profileData.title} (${profileData.yearsOfExperience}+ ans d'expérience)\n`
        + `• **Mission actuelle :** ${t(currentExp.roleKey)} chez ${currentExp.company} (${currentExp.period})\n`
        + `• **Stack clé :** Java 17/21, Spring Boot 3/4, WebFlux, Kafka, Clean/Hexagonal Architecture, GCP, Terraform, PostgreSQL, Redis, React\n`
        + `• **Projets phares :** ${keyProjects}\n`
        + `• **Certifications :** ${topCerts} (+${certificationsData.length - 4} autres)\n`
        + `• **Localisation & Contact :** ${profileData.location} · ${profileData.email}`
      : `**Recruiter Brief — ${profileData.name}**\n\n`
        + `• **Role:** ${profileData.title} (${profileData.yearsOfExperience}+ years experience)\n`
        + `• **Current:** ${t(currentExp.roleKey)} at ${currentExp.company} (${currentExp.period})\n`
        + `• **Core Stack:** Java 17/21, Spring Boot 3/4, WebFlux, Kafka, Clean/Hexagonal Architecture, GCP, Terraform, PostgreSQL, Redis, React\n`
        + `• **Key Projects:** ${keyProjects}\n`
        + `• **Certifications:** ${topCerts} (+${certificationsData.length - 4} more)\n`
        + `• **Location & Contact:** ${profileData.location} · ${profileData.email}`

    return {
      text,
      cards: [
        {
          title: fr ? 'CV imprimable / Export PDF' : 'Printable CV / PDF Export',
          subtitle: '/cv',
          description: fr
            ? 'Ouvrir le CV structuré compatible ATS prêt à imprimer ou sauvegarder en PDF.'
            : 'Open the structured ATS-friendly CV ready to print or save as PDF.',
          url: '/cv',
          external: false
        },
        {
          title: fr ? 'Explorateur d\'Architecture' : 'Architecture Blueprint Explorer',
          subtitle: '/architecture',
          description: fr
            ? 'Inspecter les schémas Hexagonal, WebFlux/Kafka et GCP/Terraform.'
            : 'Inspect Hexagonal, WebFlux/Kafka, and GCP/Terraform blueprints.',
          url: '/architecture',
          external: false
        }
      ],
      followUps: fr
        ? ['Où travaille-t-il actuellement ?', 'Quelles certifications possède-t-il ?', 'Comment le contacter ?']
        : ['Where does he work now?', 'Which certifications does he hold?', 'How can I contact him?']
    }
  }

  // 3. Specific company / experience lookup
  for (const alias of COMPANY_ALIASES) {
    if (alias.terms.some(term => matchesWord(q, term))) {
      const exp = experiencesData.find(e => e.id === alias.id)
      if (exp) {
        const achievements = exp.achievementsKeys.map(k => `• ${t(k)}`).join('\n')
        const intro = fr
          ? `Voici le détail de sa mission chez **${exp.company}** (${exp.period}) :\n\n${achievements}`
          : `Here are the highlights from **${exp.company}** (${exp.period}):\n\n${achievements}`
        return {
          text: intro,
          cards: [experienceToCard(exp, t)],
          followUps: fr
            ? ['Quelles autres missions a-t-il réalisées ?', 'Quelle est sa stack principale ?', 'Comment le contacter ?']
            : ['What are his other experiences?', 'What is his main tech stack?', 'How can I contact him?']
        }
      }
    }
  }

  // 4. Specific project match
  const matchedProject = projectsData.find(p =>
    matchesWord(q, p.id) || (p.title.toLowerCase().split('—')[0]?.trim() && matchesWord(q, normalize(p.title.split('—')[0]!.trim())))
  )
  if (matchedProject && !/(projects|projets|portfolio|all projects)/.test(q)) {
    const highlight = matchedProject.architectureHighlightsKey ? t(matchedProject.architectureHighlightsKey) : ''
    return {
      text: fr
        ? `**${matchedProject.title}** (${matchedProject.clientOrOrg || matchedProject.category})\n\n${t(matchedProject.descriptionKey)}${highlight ? `\n\n${highlight}` : ''}`
        : `**${matchedProject.title}** (${matchedProject.clientOrOrg || matchedProject.category})\n\n${t(matchedProject.descriptionKey)}${highlight ? `\n\n${highlight}` : ''}`,
      cards: [projectToCard(matchedProject, t)],
      followUps: fr
        ? ['Montre-moi ses projets clés', 'Quelles certifications possède-t-il ?']
        : ['Show me his key projects', 'Which certifications does he hold?']
    }
  }

  // 4b. MYSTIOS Company & Services overview
  if (/(services?|offres?|prestations?|studio|company|entreprise|custom website|mobile app|site web|application mobile)/.test(q) && !/(contact|email|mail|hire|recruit|recrut|linkedin|github)/.test(q)) {
    const cards: AssistantCard[] = companyServicesData.map(service => ({
      title: t(service.titleKey),
      subtitle: 'MYSTIOS',
      description: t(service.shortDescKey),
      badges: service.tags,
      url: `/services#service-${service.id}`,
      external: false
    }))
    return {
      text: fr
        ? `Via **MYSTIOS** (SARL), nous proposons **${companyServicesData.length} services d'ingénierie sur mesure** : sites & apps web, applications mobiles, développement intégrant l'IA, déploiement CI/CD, ingénierie cloud et architecture logicielle.`
        : `Through **MYSTIOS** (SARL), we deliver **${companyServicesData.length} core engineering services**: custom websites & web apps, custom mobile apps, AI-integrated development, CI/CD deployment, cloud infrastructure, and software architecture.`,
      cards,
      followUps: fr
        ? ['Comment le contacter ?', 'Montre-moi ses projets clés', 'Quelles certifications possède-t-il ?']
        : ['How can I hire him?', 'Show me his key projects', 'Which certifications does he hold?']
    }
  }

  // 5. Contact / hiring / freelance / MYSTIOS
  if (/(contact|email|mail|hire|recruit|recrut|available|disponible|freelance|mystios|linkedin|github|reach|devis|mission)/.test(q)) {
    return {
      text: fr
        ? `${profileData.name} intervient en freelance via **${profileData.company}** basé à ${profileData.location}. Vous pouvez le contacter directement par email à **${profileData.email}** ou via LinkedIn / GitHub.`
        : `${profileData.name} works as a freelance engineer through **${profileData.company}**, based in ${profileData.location}. You can reach him directly at **${profileData.email}** or connect via LinkedIn / GitHub.`,
      cards: [
        {
          title: 'Email',
          subtitle: profileData.email,
          url: `mailto:${profileData.email}`,
          external: false
        },
        {
          title: fr ? 'Formulaire de contact' : 'Contact Form',
          subtitle: '/#contact',
          url: '/#contact',
          external: false
        },
        {
          title: 'LinkedIn',
          subtitle: 'jugurtha-aitoufella',
          url: profileData.socials.linkedin,
          external: true
        },
        {
          title: 'GitHub',
          subtitle: '@jugurta',
          url: profileData.socials.github,
          external: true
        }
      ],
      followUps: fr
        ? ['Où travaille-t-il actuellement ?', 'Quelles certifications possède-t-il ?']
        : ['Where does he work now?', 'Which certifications does he hold?']
    }
  }

  // 6. Certifications
  if (/(certif|badge|diplome|google cloud certified|terraform associate|scrum|credly|psd)/.test(q)) {
    const cards: AssistantCard[] = certificationsData.map(c => ({
      title: c.title,
      subtitle: `${c.issuer}${c.issueDate ? ` · ${c.issueDate}` : ''}`,
      badges: [c.category],
      url: c.verificationUrl,
      external: true
    }))
    return {
      text: fr
        ? `Il détient **${certificationsData.length} certifications professionnelles** couvrant le Cloud (GCP), le DevOps (Terraform, Liquibase, Datadog), l'architecture (Apollo GraphQL, Gravitee, Scrum) et la data (Neo4j, Redis).`
        : `He holds **${certificationsData.length} professional certifications** spanning Cloud (GCP), DevOps (Terraform, Liquibase, Datadog), Architecture (Apollo GraphQL, Gravitee, Scrum), and Data (Neo4j, Redis).`,
      cards,
      followUps: fr
        ? ['Quelle est sa stack principale ?', 'A-t-il écrit des articles techniques ?']
        : ['What is his main tech stack?', 'Has he written technical articles?']
    }
  }

  // 7. Articles / blog / writing
  if (/(article|blog|medium|write|written|ecrit|publication|tutoriel|tutorial)/.test(q)) {
    return {
      text: fr
        ? `Il a publié **${articlesData.length} articles techniques** sur Medium (Spring Boot 3, OpenAPI, Terraform, GCP).`
        : `He has published **${articlesData.length} technical articles** on Medium (Spring Boot 3, OpenAPI, Terraform, GCP).`,
      cards: articlesData.map(a => ({
        title: a.title,
        subtitle: `${a.platform} · ${a.date}`,
        description: t(a.descriptionKey),
        badges: a.tags,
        url: a.url,
        external: true
      })),
      followUps: fr
        ? ['Montre-moi ses projets clés', 'Quelles certifications possède-t-il ?']
        : ['Show me his key projects', 'Which certifications does he hold?']
    }
  }

  // 8. Specific technology / skill match
  const matchedTech = TECH_TERMS.find(item => item.terms.some(term => matchesWord(q, term)))
  if (matchedTech && !/(stack|all skills|competences|technologies)/.test(q)) {
    const terms = matchedTech.terms
    const matchingSkills = skillsData
      .flatMap(g => g.skills.map(s => ({ group: t(g.titleKey), name: s.name })))
      .filter(s => terms.some(term => normalize(s.name).includes(term)))
    const matchingExps = experiencesData.filter(exp =>
      exp.technologies.some(tech => terms.some(term => normalize(tech).includes(term)))
    )
    const matchingProjects = projectsData.filter(p =>
      p.technologies.some(tech => terms.some(term => normalize(tech).includes(term)))
    )
    const matchingCerts = certificationsData.filter(c =>
      terms.some(term => normalize(c.title).includes(term) || normalize(c.issuer).includes(term))
    )

    if (matchingSkills.length || matchingExps.length || matchingProjects.length || matchingCerts.length) {
      const cards: AssistantCard[] = [
        ...matchingExps.map(e => experienceToCard(e, t)),
        ...matchingProjects.map(p => projectToCard(p, t)),
        ...matchingCerts.map(c => ({
          title: c.title,
          subtitle: `${c.issuer}${c.issueDate ? ` · ${c.issueDate}` : ''}`,
          badges: ['certification'],
          url: c.verificationUrl,
          external: true
        }))
      ].slice(0, 6)

      const text = fr
        ? `Oui ! **${matchedTech.label}** apparaît dans **${matchingExps.length} expérience(s)**, **${matchingProjects.length} projet(s)**${matchingCerts.length ? ` et **${matchingCerts.length} certification(s)**` : ''}.`
        : `Yes! **${matchedTech.label}** appears across **${matchingExps.length} experience(s)**, **${matchingProjects.length} project(s)**${matchingCerts.length ? `, and **${matchingCerts.length} certification(s)**` : ''}.`

      return {
        text,
        cards,
        followUps: fr
          ? ['Quelle est sa stack principale ?', 'Montre-moi ses projets clés', 'Comment le contacter ?']
          : ['What is his main tech stack?', 'Show me his key projects', 'How can I contact him?']
      }
    }
  }

  // 9. Projects overview
  if (/(project|projet|open source|open-source|github|portfolio|repo|work sample)/.test(q)) {
    const featured = q.includes('open')
      ? projectsData.filter(p => p.category === 'open-source' || p.githubUrl)
      : projectsData
    return {
      text: fr
        ? `Voici **${featured.length} projets** (entreprise, open source et architecture de référence) réalisés par ${profileData.name} :`
        : `Here are **${featured.length} projects** (enterprise, open source, and architecture references) built by ${profileData.name}:`,
      cards: featured.map(p => projectToCard(p, t)),
      followUps: fr
        ? ['Parle-moi de POPI', 'Quelles certifications possède-t-il ?', 'Comment le contacter ?']
        : ['Tell me about POPI', 'Which certifications does he hold?', 'How can I contact him?']
    }
  }

  // 10. Skills / tech stack overview
  if (/(skill|stack|tech|competence|outil|tool|language|langage|framework|cloud|devops|architecture)/.test(q)) {
    const cards: AssistantCard[] = skillsData.map(g => ({
      title: t(g.titleKey),
      badges: g.skills.map(s => s.name),
      url: g.id === 'architecture' ? '/architecture' : '/#skills',
      external: false
    }))
    return {
      text: fr
        ? `Sa stack couvre **${skillsData.length} domaines clés** — avec un cœur Backend Java 17/21, Spring Boot 3/4, WebFlux, Architecture Hexagonale/Clean, Kafka, GCP et Terraform.`
        : `His stack spans **${skillsData.length} core areas** — centered on Java 17/21, Spring Boot 3/4, WebFlux, Hexagonal/Clean Architecture, Kafka, GCP, and Terraform.`,
      cards,
      followUps: fr
        ? ['Parle-moi de son expérience chez Decathlon', 'Quelles certifications possède-t-il ?', 'Montre-moi ses projets clés']
        : ['Tell me about Decathlon', 'Which certifications does he hold?', 'Show me his key projects']
    }
  }

  // 11. Experience / career overview
  if (/(current|now|actuel|present|today|aujourd|experience|career|carriere|parcours|job|role|work|travail|mission|cv|resume)/.test(q)) {
    const currentExp = experiencesData.find(e => e.current) || experiencesData[0]!
    const wantsCurrentOnly = /(current|now|actuel|present|today|aujourd)/.test(q)
    if (wantsCurrentOnly) {
      return {
        text: fr
          ? `Actuellement, il travaille chez **${currentExp.company}** (${currentExp.period}, ${currentExp.location}) en tant que **${t(currentExp.roleKey)}**.`
          : `Currently, he works at **${currentExp.company}** (${currentExp.period}, ${currentExp.location}) as **${t(currentExp.roleKey)}**.`,
        cards: [experienceToCard(currentExp, t)],
        followUps: fr
          ? ['Parle-moi de Kiabi', 'Parle-moi de son parcours complet', 'Comment le contacter ?']
          : ['Tell me about Kiabi', 'Show his full career timeline', 'How can I contact him?']
      }
    }

    return {
      text: fr
        ? `${profileData.name} compte **${profileData.yearsOfExperience}+ ans d'expérience** sur **${experiencesData.length} missions majeures** en retail, cloud et systèmes réactifs.`
        : `${profileData.name} has **${profileData.yearsOfExperience}+ years of experience** across **${experiencesData.length} major roles** in retail, cloud, and reactive systems.`,
      cards: experiencesData.map(e => experienceToCard(e, t)),
      followUps: fr
        ? ['Parle-moi de Kiabi', 'Parle-moi de Decathlon', 'Quelle est sa stack principale ?']
        : ['Tell me about Kiabi', 'Tell me about Decathlon', 'What is his main tech stack?']
    }
  }

  // 12. About / who
  if (/(who|qui|about|propos|bio|summary|intro|presente|jugurtha|ait oufella)/.test(q)) {
    return {
      text: fr
        ? `**${profileData.name}** est **${profileData.title}** basé à ${profileData.location}, avec **${profileData.yearsOfExperience}+ ans d'expérience** et ${certificationsData.length} certifications. Il accompagne les entreprises via **${profileData.company}** sur Java, Spring Boot, les architectures réactives et le Cloud.`
        : `**${profileData.name}** is a **${profileData.title}** based in ${profileData.location}, with **${profileData.yearsOfExperience}+ years of experience** and ${certificationsData.length} certifications. Through **${profileData.company}**, he specializes in Java, Spring Boot, reactive architectures, and Cloud infrastructure.`,
      cards: [
        {
          title: profileData.name,
          subtitle: `${profileData.company} · ${profileData.location}`,
          description: profileData.subtitle,
          badges: ['Java 17/21', 'Spring Boot 3/4', 'WebFlux', 'GCP', 'Terraform', 'Kafka']
        }
      ],
      followUps: fr
        ? ['Où travaille-t-il actuellement ?', 'Montre-moi ses projets clés', 'Comment le contacter ?']
        : ['Where does he work now?', 'Show me his key projects', 'How can I contact him?']
    }
  }

  // 13. Fallback
  return {
    text: fr
      ? `Je n'ai pas trouvé de correspondance exacte pour « ${rawQuery} ». Vous pouvez me poser des questions sur son **poste actuel (Kiabi)**, ses **expériences** (Decathlon, Leroy Merlin, Adeo, SpikeeLabs, Sopra Steria), sa **stack technique** (Java, Spring Boot, Kafka, GCP, Terraform…), ses **projets**, ses **certifications** ou son **contact**.`
      : `I didn't find an exact match for "${rawQuery}". Try asking about his **current role (Kiabi)**, **experiences** (Decathlon, Leroy Merlin, Adeo, SpikeeLabs, Sopra Steria), **tech stack** (Java, Spring Boot, Kafka, GCP, Terraform…), **projects**, **certifications**, or **contact details**.`,
    followUps: defaultFollowUps(locale)
  }
}
