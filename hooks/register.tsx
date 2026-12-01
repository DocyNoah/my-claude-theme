import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import type { Lang, ThemeId } from '../types'
import { makeColors } from './make-colors.js'

// ── 테마 ─────────────────────────────────────────────────────

// GitHub Dark: GitHub 다크 팔레트. 다크 전용.
// 색상 출처: https://claude-themes.skynettheone.me/themes/github-dark-default/
// 원래 팔레트는 GitHub Primer VS Code 테마(MIT License,
// https://github.com/primer/github-vscode-theme)에서 왔다.
const githubDark = makeColors({
  label: 'GitHub Dark',
  only: 'dark',
  codeTheme: { dark: 'github-dark' },
  roles: { accent: '#2f81f7', danger: '#f85149', success: '#3fb950', warning: '#d29922', pro: '#bc8cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d1117',
        'surface-1': '#171b22',
        'surface-2': '#171b22',
        'surface-3': '#171b22',
        'text-primary': '#e6edf3',
        'text-muted': '#7d8590',
      },
    },
    git: { added: '#3fb950', removed: '#f85149', merged: '#bc8cff', modified: '#d29922' },
  },
})

// GitHub Dark Contrast: GitHub Dark를 복사해 섹션명 색을 바꾼 테마. 다크 전용.
// 실제 화면에서 확인한 결과, 사이드바의 섹션명은 text-secondary,
// 세션명은 text-primary를 쓴다. 섹션명 색(text-secondary)을 파랑으로 바꾼다.
// text-secondary는 앱 공통 글자색이라, 같은 색을 쓰는 다른 보조 글자도 함께 파래진다.
//   text-primary   #e6edf3 (원본과 같음)
//   text-secondary 자동(#b8bfc8) → #58a6ff (파랑)
const githubDarkContrast = makeColors({
  label: 'GitHub Dark Contrast',
  only: 'dark',
  codeTheme: { dark: 'github-dark' },
  roles: { accent: '#2f81f7', danger: '#f85149', success: '#3fb950', warning: '#d29922', pro: '#bc8cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d1117',
        'surface-1': '#171b22',
        'surface-2': '#171b22',
        'surface-3': '#171b22',
        'text-primary': '#e6edf3',
        'text-secondary': '#58a6ff',
        'text-muted': '#7d8590',
      },
    },
    git: { added: '#3fb950', removed: '#f85149', merged: '#bc8cff', modified: '#d29922' },
  },
})

// Dreamy: GitHub Dark 색을 그대로 쓰고, 배경에 천천히 움직이는 빛 장면을 깐 테마. 다크 전용.
// - 글자·강조색: GitHub Dark와 같다. 섹션명(text-secondary)만 은은한 하늘색으로
//   바꿔 세션명(text-primary)과 구분되게 했다.
// - 표면: 원본은 카드·패널 단계가 모두 같은 색이라, 조금씩 밝기를 벌려 경계를 살렸다.
// - 배경 장면: 모서리에서 파랑·청록 빛이 번지고, 위에서 옅은 빛줄기가 내려오며,
//   작은 빛 알갱이가 느리게 반짝인다. 글자가 놓이는 가운데와 입력창이 있는 아래쪽은 비워 둔다.
const dreamy = makeColors({
  label: 'Dreamy',
  only: 'dark',
  codeTheme: { dark: 'github-dark' },
  roles: { accent: '#2f81f7', danger: '#f85149', success: '#3fb950', warning: '#d29922', pro: '#bc8cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d1117',
        'surface-1': '#151b24',
        'surface-2': '#19202a',
        'surface-3': '#1b222d',
        'text-primary': '#e6edf3',
        'text-secondary': '#9cc3f5',
        'text-muted': '#7d8590',
      },
    },
    git: { added: '#3fb950', removed: '#f85149', merged: '#bc8cff', modified: '#d29922' },
  },
})

// Dreamy Contrast: Dreamy를 복사해 밝은 것은 더 밝게, 어두운 것은 더 어둡게 해서 대비를 키운 테마. 다크 전용.
// - 세션명(text-primary): #e6edf3 → #f6f8fa (흰색에 가깝게)
// - 섹션명(text-secondary): #9cc3f5 → #84b8f4 (조금 더 진하게)
// - 흐린 글자(text-muted): #7d8590 (Dreamy와 같음)
// - 배경·표면: #0d1117·#151b24·#19202a·#1b222d → #05070b·#0b0f15·#10151c·#121820 (모두 더 어둡게)
// - 배경 장면: Dreamy와 같은 빛, 바탕만 #05070b로 더 어둡게
// - 유리 패널: 불투명도 0.55 → 0.78, 색도 더 어두운 #05070b
const dreamyContrast = makeColors({
  label: 'Dreamy Contrast',
  only: 'dark',
  codeTheme: { dark: 'github-dark' },
  roles: { accent: '#2f81f7', danger: '#f85149', success: '#3fb950', warning: '#d29922', pro: '#bc8cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#05070b',
        'surface-1': '#0b0f15',
        'surface-2': '#10151c',
        'surface-3': '#121820',
        'text-primary': '#f6f8fa',
        'text-secondary': '#84b8f4',
        'text-muted': '#7d8590',
      },
    },
    git: { added: '#3fb950', removed: '#f85149', merged: '#bc8cff', modified: '#d29922' },
  },
})

// Default Contrast: 앱 기본 테마(Default)의 회색 단계를 그대로 복사하고 구분감을 키운 테마. 라이트·다크.
// - 테두리: contrast 'more'로 테두리와 포커스 테두리를 더 진하게
// - 섹션명(text-secondary)을 파랑으로. 배경과의 대비를 키웠다.
//   다크 모드: 회색 200단계 #c3c2b7 → #7db4ff (#0b0b0b 위 대비 9.2:1)
//   라이트 모드: 회색 600단계 #52514e → #1a5fc4 (#f9f9f7 위 대비 5.7:1)
// 강조색은 넣지 않아 앱 기본 그대로 남는다.
// 회색 단계 값 출처: 앱에 들어 있는 CSS의 기본(:root) 회색 팔레트. 라이트·다크가 같은
// 단계표를 쓰고, 모드마다 고르는 단계만 다르다(다크 섹션명 200단계, 라이트 섹션명 600단계).
const APP_DEFAULT_RAMP = {
  0: '#ffffff', 10: '#fcfcfb', 20: '#f9f9f7', 30: '#f6f6f4', 40: '#f3f3f0', 50: '#f0efec',
  60: '#edece8', 70: '#eae9e4', 80: '#e7e6e1', 90: '#e4e3dd', 100: '#e1e0d9', 150: '#d2d1c7',
  200: '#c3c2b7', 250: '#b4b3a8', 300: '#a5a49a', 350: '#97958d', 400: '#898781', 450: '#7b7974',
  500: '#6d6b67', 550: '#5f5e5a', 600: '#52514e', 650: '#454442', 700: '#383835', 750: '#2c2c2a',
  800: '#20201f', 810: '#1e1e1d', 820: '#1c1c1b', 830: '#1a1a19', 840: '#181817', 850: '#151515',
  860: '#131313', 870: '#111111', 880: '#0f0f0f', 890: '#0d0d0d', 900: '#0b0b0b',
}

const defaultContrast = makeColors({
  label: 'Default Contrast',
  contrast: 'more',
  light: { gray: { stops: { ...APP_DEFAULT_RAMP, 600: '#1a5fc4' } } },
  dark: { gray: { stops: { ...APP_DEFAULT_RAMP, 200: '#7db4ff' } } },
})

const DREAMY_SCENE = 'dreamy-glow'
const DREAMY_CONTRAST_SCENE = 'dreamy-contrast-glow'

// Dreamy 계열 배경 장면. 순수 벡터와 CSS 애니메이션만 쓴다. 움직임은 수십 초 단위로 느리게.
// 동작 줄이기 설정에서는 애니메이션이 빠지므로, 기본 위치와 투명도만으로도 완성된 그림이 되게 했다.
// base는 빛 아래 깔리는 바탕색이다.
const dreamySvg = (base: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="g-blue" cx="50%" cy="50%" r="50%">
<stop offset="0%" stop-color="#2f81f7" stop-opacity="0.55"/>
<stop offset="45%" stop-color="#2f81f7" stop-opacity="0.18"/>
<stop offset="100%" stop-color="#2f81f7" stop-opacity="0"/>
</radialGradient>
<radialGradient id="g-cyan" cx="50%" cy="50%" r="50%">
<stop offset="0%" stop-color="#39c5cf" stop-opacity="0.42"/>
<stop offset="50%" stop-color="#39c5cf" stop-opacity="0.12"/>
<stop offset="100%" stop-color="#39c5cf" stop-opacity="0"/>
</radialGradient>
<radialGradient id="g-sky" cx="50%" cy="50%" r="50%">
<stop offset="0%" stop-color="#79c0ff" stop-opacity="0.30"/>
<stop offset="100%" stop-color="#79c0ff" stop-opacity="0"/>
</radialGradient>
<linearGradient id="g-ray" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="#a5d6ff" stop-opacity="0.16"/>
<stop offset="60%" stop-color="#a5d6ff" stop-opacity="0.04"/>
<stop offset="100%" stop-color="#a5d6ff" stop-opacity="0"/>
</linearGradient>
<radialGradient id="g-dot" cx="50%" cy="50%" r="50%">
<stop offset="0%" stop-color="#cae8ff" stop-opacity="0.9"/>
<stop offset="100%" stop-color="#cae8ff" stop-opacity="0"/>
</radialGradient>
</defs>
<style>
.drift-a { animation: drift-a 48s ease-in-out infinite alternate; }
.drift-b { animation: drift-b 62s ease-in-out infinite alternate; }
.drift-c { animation: drift-c 55s ease-in-out infinite alternate; }
.breathe { animation: breathe 18s ease-in-out infinite alternate; }
.ray { animation: ray 30s ease-in-out infinite alternate; }
.twinkle { animation: twinkle 7s ease-in-out infinite alternate; }
.twinkle.t2 { animation-duration: 9s; animation-delay: -3s; }
.twinkle.t3 { animation-duration: 11s; animation-delay: -6s; }
@keyframes drift-a { from { transform: translate(0px, 0px); } to { transform: translate(90px, 60px); } }
@keyframes drift-b { from { transform: translate(0px, 0px); } to { transform: translate(-110px, 70px); } }
@keyframes drift-c { from { transform: translate(0px, 0px); } to { transform: translate(70px, -50px); } }
@keyframes breathe { from { opacity: 0.75; } to { opacity: 1; } }
@keyframes ray { from { opacity: 0.6; } to { opacity: 1; } }
@keyframes twinkle { from { opacity: 0.15; } to { opacity: 0.7; } }
</style>
<rect width="1600" height="1000" fill="${base}"/>
<g class="breathe">
<ellipse class="drift-a" cx="140" cy="80" rx="720" ry="560" fill="url(#g-blue)"/>
<ellipse class="drift-b" cx="1500" cy="140" rx="640" ry="500" fill="url(#g-cyan)"/>
<ellipse class="drift-c" cx="1380" cy="920" rx="520" ry="380" fill="url(#g-sky)"/>
<ellipse class="drift-b" cx="60" cy="960" rx="420" ry="320" fill="url(#g-cyan)" opacity="0.6"/>
</g>
<polygon class="ray" points="0,0 520,0 1100,1000 640,1000" fill="url(#g-ray)" opacity="0.8"/>
<polygon class="ray" points="380,0 600,0 1300,1000 1120,1000" fill="url(#g-ray)" opacity="0.5"/>
<g fill="url(#g-dot)">
<circle class="twinkle" cx="260" cy="210" r="6" opacity="0.4"/>
<circle class="twinkle t2" cx="1310" cy="260" r="5" opacity="0.4"/>
<circle class="twinkle t3" cx="1460" cy="520" r="7" opacity="0.4"/>
<circle class="twinkle t2" cx="180" cy="560" r="5" opacity="0.4"/>
<circle class="twinkle t3" cx="430" cy="90" r="4" opacity="0.4"/>
<circle class="twinkle" cx="1180" cy="70" r="4" opacity="0.4"/>
</g>
</svg>`

// ── 문구 ─────────────────────────────────────────────────────
// 화면에 보이는 문구는 Claude 응답 언어 설정(settings.json의 "language")을 따른다.
// 한국어 설정이면 한국어, 그 밖에는 영어.

const TEXT = {
  en: {
    paneTitle: 'Theme',
    heading: 'Choose a theme',
    close: 'Close',
    inUse: 'In use',
    footer: 'Your choice is saved and applies to every session.',
    menuOpen: 'Open theme panel',
    menuCurrent: (name: string) => `Current: ${name}`,
    toast: (name: string) => `Theme: ${name}`,
    styleFallback: (error: string) => `Theme style was rejected, so only colors are applied: ${error}`,
    sceneAlt: 'Blue and cyan glow from the corners, a faint light ray, and slowly twinkling specks',
  },
  ko: {
    paneTitle: '테마',
    heading: '테마 고르기',
    close: '닫기',
    inUse: '사용 중',
    footer: '고른 테마는 저장되어 모든 세션에 적용됩니다.',
    menuOpen: '테마 패널 열기',
    menuCurrent: (name: string) => `지금: ${name}`,
    toast: (name: string) => `테마: ${name}`,
    styleFallback: (error: string) => `테마 스타일이 거부되어 색만 적용합니다: ${error}`,
    sceneAlt: '모서리에서 번지는 파랑과 청록 빛, 옅은 빛줄기와 느리게 반짝이는 빛 알갱이',
  },
} as const

// "korean", "Korean", "ko", "한국어" 같은 값을 한국어로 본다.
const langOf = (value: unknown): Lang =>
  typeof value === 'string' && /^(ko\b|kor|korean|한국)/i.test(value.trim()) ? 'ko' : 'en'

type Choice = { id: ThemeId; name: string; hint: Record<Lang, string>; look?: ThemeSetArgs }

// 이름 규칙: 바탕 테마 이름, 그리고 구분감을 키운 변형은 바탕 이름 뒤에 "Contrast".
// 설명 규칙: 짧게, 바탕과 달라진 점만. 다크 전용이면 끝에 "· Dark only"(한국어는 "· 다크 전용").
const CHOICES: readonly Choice[] = [
  { id: 'default', name: 'Default', hint: { en: 'App default', ko: '앱 기본' } },
  {
    id: 'default-contrast',
    name: 'Default Contrast',
    hint: { en: 'Stronger borders, blue sections', ko: '진한 테두리, 파란 섹션명' },
    look: {
      colors: defaultContrast.theme,
      // 내 메시지 말풍선에 테두리. border-stronger는 라이트·다크 모드에 맞춰 바뀌는 색 이름이다.
      style: { UserMessage: { borderColor: 'border-stronger', borderWidth: 1 } },
    },
  },
  {
    id: 'github-dark',
    name: 'GitHub Dark',
    hint: { en: 'GitHub palette · Dark only', ko: 'GitHub 팔레트 · 다크 전용' },
    look: { colors: githubDark.theme },
  },
  {
    id: 'github-dark-contrast',
    name: 'GitHub Dark Contrast',
    hint: { en: 'Blue sections · Dark only', ko: '파란 섹션명 · 다크 전용' },
    look: { colors: githubDarkContrast.theme },
  },
  {
    id: 'dreamy',
    name: 'Dreamy',
    hint: { en: 'Soft glow, glass panels · Dark only', ko: '은은한 빛, 유리 패널 · 다크 전용' },
    look: {
      colors: dreamy.theme,
      backdrop: { scene: DREAMY_SCENE, glass: { blur: 24, tint: '#0d1117', opacity: 0.55 } },
    },
  },
  {
    id: 'dreamy-contrast',
    name: 'Dreamy Contrast',
    hint: { en: 'Higher contrast · Dark only', ko: '더 높은 대비 · 다크 전용' },
    look: {
      colors: dreamyContrast.theme,
      backdrop: { scene: DREAMY_CONTRAST_SCENE, glass: { blur: 24, tint: '#05070b', opacity: 0.78 } },
    },
  },
]

const STORE_KEY = 'theme'
const PANE = 'theme-switcher'

// 이 세션에 지금 칠해진 테마. 우클릭 메뉴와 패널이 읽고, 바뀌면 다시 그린다.
const current = atom({ plugin: 'theme-switcher', key: 'current' } as const, 'default' as ThemeId)
// 화면 문구 언어. 설정이 바뀌면 다시 그린다.
const lang = atom({ plugin: 'theme-switcher', key: 'lang' } as const, 'en' as Lang)

const isThemeId = (value: unknown): value is ThemeId => CHOICES.some(c => c.id === value)

const nameOf = (id: ThemeId) => CHOICES.find(c => c.id === id)?.name ?? id

// 응답 언어 설정을 읽어 문구 언어를 맞춘다.
async function refreshLang($: EngineInterface) {
  const next = langOf(await $.settings.read({ key: 'language' }))

  if (next !== (await read($, lang))) {
    await update($, lang, () => next)
  }
}

// 테마 패널을 연다. Esc로도 닫힌다.
const openPane = async ($: EngineInterface) =>
  $.ui.open({ id: PANE, title: TEXT[await read($, lang)].paneTitle, closeOnEscape: true })

// 테마를 이 세션에 칠하고, save면 다음 세션도 쓰도록 저장한다.
async function apply($: EngineInterface, id: ThemeId, save: boolean) {
  const choice = CHOICES.find(c => c.id === id)

  if (choice?.look !== undefined) {
    try {
      await $.theme.set(choice.look)
    } catch (error) {
      // style을 받지 않는 앱 버전은 set 전체를 거부하므로, style을 빼고 다시 칠한다.
      $.ui.log(TEXT[await read($, lang)].styleFallback(String(error)))
      const { style: _style, ...withoutStyle } = choice.look
      await $.theme.set(withoutStyle)
    }
  } else {
    await $.theme.clear()
  }
  await update($, current, () => id)

  if (save) {
    await $.store.set(STORE_KEY, id)
  }
}

// 사람이 고른 경우: 칠하고 저장하고 알림
async function choose($: EngineInterface, id: ThemeId) {
  await apply($, id, true)
  $.ui.toast(TEXT[await read($, lang)].toast(nameOf(id)))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await refreshLang($)

    // 저장해 둔 테마가 있으면 이 세션에도 칠한다. Default면 아무것도 지우지 않는다.
    const saved = await $.store.get(STORE_KEY)

    if (isThemeId(saved) && saved !== 'default') {
      await apply($, saved, false)
    }

    // 몇 초마다: 다른 세션에서 바꾼 테마를 따라가고, 응답 언어 설정이 바뀌었으면 문구를 바꾼다.
    $.clock.every(4000, () => {
      void (async () => {
        await refreshLang($)
        const stored = await $.store.get(STORE_KEY)

        if (isThemeId(stored) && stored !== (await read($, current))) {
          await apply($, stored, false)
        }
      })()
    })

    return next(e)
  })

  // ── Dreamy 계열 테마의 배경 장면 ──────────────────────────
  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.plugin !== 'theme-switcher' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }

    const base =
      e.props.scene === DREAMY_SCENE ? '#0d1117' : e.props.scene === DREAMY_CONTRAST_SCENE ? '#05070b' : undefined

    if (base === undefined) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)
    const t = TEXT[await read($, lang)]

    return <Svg source={dreamySvg(base)} alt={t.sceneAlt} isInteractive />
  })

  // ── 채팅 우클릭 메뉴: 테마 패널 열기 한 줄 ─────────────────
  on('ui.render', { component: 'ContextMenu' }, async ($, e) => {
    const { Button, Text } = $.ui.resolve(e)
    const now = await read($, current)
    const t = TEXT[await read($, lang)]

    return (
      <Button key="theme-panel" onPress={() => openPane($)}>
        {t.menuOpen} <Text dimColor>{t.menuCurrent(nameOf(now))}</Text>
      </Button>
    )
  })

  // ── 테마 패널: 여기서 테마를 고른다 ───────────────────────
  // 테마를 모두 보여 주고, 지금 쓰는 테마에는 ✓ 표시를 붙인다.
  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const now = await read($, current)
    const l = await read($, lang)
    const t = TEXT[l]

    return (
      <Box flexDirection="column" gap={1}>
        <Box flexDirection="row" justifyContent="space-between">
          <Text bold>{t.heading}</Text>
          <Button key="close" role="dismiss" onPress={() => $.ui.close({ id: PANE })}>
            {t.close}
          </Button>
        </Box>
        {CHOICES.map(c => (
          <Box flexDirection="column">
            <Button
              key={`pick-${c.id}`}
              variant={c.id === now ? 'primary' : 'secondary'}
              onPress={() => (c.id === now ? undefined : choose($, c.id))}
            >
              {c.id === now ? `✓ ${c.name}` : c.name}
            </Button>
            <Text dimColor>{c.id === now ? t.inUse : c.hint[l]}</Text>
          </Box>
        ))}
        <Text dimColor>{t.footer}</Text>
      </Box>
    )
  })
}
