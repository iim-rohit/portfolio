import {
  Atom,
  BadgeCheck,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  GitFork,
  GraduationCap,
  Paintbrush,
  Server,
  Terminal,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import type { IconKey } from '../data/types'

const iconMap: Record<IconKey, LucideIcon> = {
  html: FileCode2,
  css: Paintbrush,
  javascript: Braces,
  react: Atom,
  c: Terminal,
  cpp: Cpu,
  git: GitFork,
  github: GitBranch,
  vscode: Code2,
  mongodb: Database,
  express: Server,
  node: Server,
  degree: GraduationCap,
  school: GraduationCap,
  certificate: BadgeCheck,
}

interface IconProps extends LucideProps {
  name: IconKey
}

export function Icon({ name, ...props }: IconProps) {
  const Component = iconMap[name]
  return <Component aria-hidden="true" {...props} />
}
