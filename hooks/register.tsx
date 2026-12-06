import type { Register, ThemeSetArgs, ThemeMessageRule } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// Fresh Port: a navy harbour look for the Claude desktop and mobile apps.
// Logo navy ground, ice-blue and teal light, strong frosted glass.

const NAVY = '#112331'
const INK = '#eef3f8'
const SOFT = '#a9b7c9'
const ICE = '#8fc3ec'
const TEAL = '#5ccbbf'

// Dark only, like the dashboard it matches.
export const { theme, problems } = makeColors({
  label: 'Fresh Port',
  only: 'dark',
  roles: { accent: TEAL, danger: '#f39393', success: '#6fd3a3', warning: '#f0c96a', pro: ICE },
  dark: {
    gray: {
      anchors: {
        'surface-0': NAVY,
        'surface-1': '#162a3a',
        'surface-2': '#1a2f41',
        'surface-3': '#1c3244',
        'text-primary': INK,
        'text-secondary': SOFT,
        'text-muted': '#8d9db2',
      },
    },
  },
})

const glassCard: ThemeMessageRule = {
  radius: 18,
  borderWidth: 1,
  paddingX: 16,
  paddingY: 12,
  shadow: { x: 0, y: 8, blur: 24, color: '#04101a66' },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'harbour', glass: { blur: 22, tint: NAVY, opacity: 0.5 } },
}

export const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'] },
    Heading: { color: ICE, fontWeight: 'semibold' },
    UserMessage: { ...glassCard, color: INK, backgroundColor: '#1d4152f2', borderColor: '#5ccbbf59' },
    AssistantMessage: { ...glassCard, color: INK, backgroundColor: '#142838eb', borderColor: '#ffffff1f' },
    ToolUse: {
      color: SOFT,
      backgroundColor: '#152a3be6',
      borderColor: '#8fc3ec33',
      borderWidth: 1,
      radius: 12,
      paddingX: 10,
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // An older app that doesn't take `style`: keep the colours and the scene.
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  // The harbour behind the glass, on the apps that draw a backdrop.
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A ship bobbing on a calm navy harbour under ice and teal light" />
  })
}
