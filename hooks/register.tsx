import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'
import { localHour, parseUtcOffsetMinutes, schemeForHour, type Scheme } from './clock.js'

const { theme, problems } = makeColors({
  label: 'Sunlit forest',
  roles: { accent: '#2f7d4f', danger: '#b3392f', success: '#4e7d3a', warning: '#a86f14', pro: '#6d4f94' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#d9e8c4',
        'surface-1': '#e4efd3',
        'surface-2': '#eef5e2',
        'text-primary': '#14301b',
        'text-secondary': '#2e4d36',
        'text-muted': '#456149',
      },
    },
  },
  dark: {
    roles: { accent: '#5fb886', danger: '#e0766c', success: '#7cbf6a', warning: '#d9a44a', pro: '#a98fd6' },
    gray: {
      anchors: {
        'surface-0': '#0c1719',
        'surface-1': '#122022',
        'surface-2': '#18292b',
        'surface-3': '#1e3133',
        'text-primary': '#e4efe9',
        'text-secondary': '#b7c9c1',
        'text-muted': '#93aba2',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'sunlit-forest', glass: { blur: 14, opacity: 0.5 } },
}

const MINUTE_MS = 60_000

const hostUtcOffsetMinutes = async ($: EngineInterface): Promise<number | undefined> => {
  try {
    const { exitCode, stdout } = await $.process.run(['date', '+%z'], { timeoutMs: 5_000 })
    return exitCode === 0 ? parseUtcOffsetMinutes(stdout) : undefined
  } catch {
    return undefined
  }
}

export const register: Register = on => {
  let shownScheme: Scheme | undefined

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    const followClock = async () => {
      const now = await $.clock.now()
      const offset = await hostUtcOffsetMinutes($)
      const scheme = schemeForHour(offset === undefined ? new Date(now).getHours() : localHour(now, offset))

      if (scheme !== shownScheme) {
        shownScheme = scheme
        await $.theme.set({ ...LOOK, overrideColorScheme: scheme })
      }
    }

    await followClock()
    $.clock.every(MINUTE_MS, followClock)
    $.ui.status(undefined)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A redwood and elm forest, sunlit by day and moonlit by night" isInteractive />
  })
}
