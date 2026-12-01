export interface CommandContext {
  navigate: (path: string) => void
  closePalette: () => void
  setTheme: (theme: 'light' | 'dark') => void
  openOverlay: (overlay: 'hire' | 'connect' | 'credits' | 'settings') => void
}

export interface CommandResult {
  lines: string[]
}

type CommandHandler = (args: string[], ctx: CommandContext) => CommandResult

interface CommandDef {
  description: string
  run: CommandHandler
}

function goto(path: string, ctx: CommandContext, lines: string[]): CommandResult {
  ctx.navigate(path)
  setTimeout(() => ctx.closePalette(), 400)
  return { lines }
}

export const commands: Record<string, CommandDef> = {
  help: {
    description: 'list available commands',
    run: () => ({
      lines: [
        'available commands:',
        ...Object.entries(commands).map(([name, def]) => `  ${name.padEnd(10)} ${def.description}`),
      ],
    }),
  },
  about: {
    description: 'open the about screen',
    run: (_args, ctx) => goto('/about', ctx, ['opening about...']),
  },
  projects: {
    description: 'open the creations archive',
    run: (_args, ctx) => goto('/projects', ctx, ['loading projects...']),
  },
  achievements: {
    description: 'open achievements and skills',
    run: (_args, ctx) => goto('/achievements', ctx, ['loading achievements...']),
  },
  logs: {
    description: 'open the data logs',
    run: (_args, ctx) => goto('/logs', ctx, ['fetching logs...']),
  },
  games: {
    description: 'open the mini games',
    run: (_args, ctx) => goto('/games', ctx, ['loading mini games...']),
  },
  contact: {
    description: 'open the connection form',
    run: (_args, ctx) => {
      ctx.closePalette()
      setTimeout(() => ctx.openOverlay('connect'), 250)
      return { lines: ['opening connection...'] }
    },
  },
  credits: {
    description: 'show the credits',
    run: (_args, ctx) => {
      ctx.closePalette()
      setTimeout(() => ctx.openOverlay('credits'), 250)
      return { lines: ['rolling credits...'] }
    },
  },
  home: {
    description: 'return to the beginning',
    run: (_args, ctx) => goto('/', ctx, ['returning home...']),
  },
  theme: {
    description: 'theme [dark|light] - switch color theme',
    run: (args, ctx) => {
      const value = args[0]
      if (value === 'dark' || value === 'light') {
        ctx.setTheme(value)
        return { lines: [`theme set to ${value}`] }
      }
      return { lines: ['usage: theme [dark|light]'] }
    },
  },
  whoami: {
    description: 'print a short bio',
    run: () => ({
      lines: [
        'frontend developer - react, typescript, next.js, tailwind css.',
        'building clean, responsive, interactive web experiences.',
      ],
    }),
  },
  clear: {
    description: 'clear the terminal output',
    run: () => ({ lines: [] }),
  },
}

export function runCommand(input: string, ctx: CommandContext): CommandResult {
  const trimmed = input.trim()
  if (!trimmed) return { lines: [] }
  const [name, ...args] = trimmed.split(/\s+/)
  const command = commands[name.toLowerCase()]
  if (!command) {
    return { lines: [`command not found: ${name}`, 'type "help" to see available commands'] }
  }
  return command.run(args, ctx)
}
