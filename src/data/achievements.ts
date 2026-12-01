import { experience } from '@/data/experience'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import { shortTitle } from '@/lib/gallery'

export type Rarity = 'legendary' | 'epic' | 'rare' | 'uncommon'
export type AchievementStatus = 'achieved' | 'progress' | 'todo'

export interface Achievement {
  id: string
  title: string
  description: string
  rarity: Rarity
  status: AchievementStatus
  /** Shown in the date strip: "Achieved: 2026", "Unlocked", or the progress of a goal. */
  note: string
}

/** Colours from the file: gold for legendary, the accent for epic, blue for rare, green for uncommon. */
export const rarityStyle: Record<Rarity, { rgb: string; label: string }> = {
  legendary: { rgb: '232 187 74', label: 'Legendary' },
  epic: { rgb: 'var(--color-red)', label: 'Epic' },
  rare: { rgb: '74 175 232', label: 'Rare' },
  uncommon: { rgb: '86 205 97', label: 'Uncommon' },
}

const games = projects.filter((project) => project.category.includes('Game Development'))
const latestYear = projects.reduce((latest, project) => (project.year > latest ? project.year : latest), projects[0]?.year ?? '')

/** Goals the progress ring counts towards. Edit the targets to suit. */
const goals = [
  { id: 'goal-projects', title: 'Ship 10 projects', target: 10, current: projects.length, rarity: 'legendary' as Rarity, text: 'Build and publish ten projects.' },
  { id: 'goal-games', title: 'Build 5 browser games', target: 5, current: games.length, rarity: 'rare' as Rarity, text: 'Keep making games with React and canvas.' },
]

const rarityByGroup: Rarity[] = ['epic', 'rare', 'uncommon']

/**
 * Achievements are built from what is already on the site: the roles held, the projects shipped
 * and every skill in the toolkit, plus the goals above. Nothing here is invented.
 */
export const achievements: Achievement[] = [
  {
    id: 'shipped',
    title: `Shipped ${projects.length} projects`,
    description: `${projects.length} projects built and published, from dashboards to full-stack apps and games.`,
    rarity: 'legendary',
    status: 'achieved',
    note: `Achieved: ${latestYear}`,
  },
  ...experience.map<Achievement>((role) => ({
    id: `role-${role.id}`,
    title: `${role.position} at ${role.company}`,
    description: role.description,
    rarity: 'epic',
    status: 'achieved',
    note: `Achieved: ${role.startDate} - ${role.endDate}`,
  })),
  ...(games.length > 0
    ? [
        {
          id: 'games',
          title: `Built ${games.length} browser games`,
          description: games.map(shortTitle).join(', ') + '.',
          rarity: 'epic' as Rarity,
          status: 'achieved' as AchievementStatus,
          note: `Achieved: ${latestYear}`,
        },
      ]
    : []),
  ...projects
    .filter((project) => project.featured)
    .map<Achievement>((project) => ({
      id: `release-${project.id}`,
      title: `Released ${shortTitle(project)}`,
      description: project.summary,
      rarity: 'epic',
      status: 'achieved',
      note: `Achieved: ${project.year}`,
    })),
  ...skillGroups.flatMap((group, groupIndex) =>
    group.skills.map<Achievement>((skill) => ({
      id: `skill-${skill.name}`,
      title: skill.name,
      description: `${skill.description} ${skill.usage}`,
      rarity: rarityByGroup[Math.min(groupIndex, rarityByGroup.length - 1)],
      status: 'achieved',
      note: `Unlocked: ${group.title}`,
    })),
  ),
  ...goals.map<Achievement>((goal) => ({
    id: goal.id,
    title: goal.title,
    description: goal.text,
    rarity: goal.rarity,
    status: goal.current >= goal.target ? 'achieved' : goal.current > 0 ? 'progress' : 'todo',
    note: goal.current >= goal.target ? 'Achieved' : `Ongoing: ${goal.current} / ${goal.target}`,
  })),
]
