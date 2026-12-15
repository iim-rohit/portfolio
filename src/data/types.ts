export type IconKey =
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'c'
  | 'cpp'
  | 'git'
  | 'github'
  | 'vscode'
  | 'mongodb'
  | 'express'
  | 'node'
  | 'degree'
  | 'school'
  | 'certificate'

export interface NavItem {
  label: string
  href: `#${string}`
}

export interface Skill {
  name: string
  category: 'Frontend' | 'Programming' | 'Tools' | 'Learning'
  icon: IconKey
}

export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  illustration: 'chat' | 'billing'
  liveUrl: string | null
  githubUrl: string | null
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  period: string
  icon: IconKey
}

export interface Certification {
  title: string
  issuer: string
  icon: IconKey
}

export interface PortfolioContent {
  meta: {
    title: string
    description: string
    keywords: string[]
  }
  person: {
    name: string
    initials: string
    role: string
    location: string
    email: string
    phone: string
    phoneHref: string
    status: string
    resumeUrl: string
    github: string
    linkedin: string
    heroHeading: string
    heroIntro: string
    aboutHeading: string
    aboutDescription: string
  }
  nav: NavItem[]
  skills: Record<'Frontend' | 'Programming' | 'Tools' | 'Learning', Skill[]>
  projects: Project[]
  education: EducationItem[]
  certification: Certification
  journeyItems: string[]
}

export type { PortfolioContent as default }
