export interface NavItem {
  label: string
  href: string
  /** A short line shown under the tab. */
  caption: string
}

/** The five tabs from the design, in order. */
export const navItems: NavItem[] = [
  { label: 'Beginning', href: '/', caption: 'Start here: who I am and what I build.' },
  { label: 'Logs', href: '/logs', caption: 'Case studies and work history, entry by entry.' },
  { label: 'Achievements', href: '/achievements', caption: 'Milestones reached and skills unlocked.' },
  { label: 'Creations', href: '/projects', caption: 'Everything I have built, project by project.' },
  { label: 'Games', href: '/games', caption: 'Browser games made with React and canvas.' },
]
