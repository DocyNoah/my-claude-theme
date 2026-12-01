import type { On } from 'claude-code'
import type { Engine } from 'claude-code/testing'
import { expect, test } from 'claude-code/testing'

// 테마가 칠해질 때마다 어떤 테마였는지 기록한다(테스트는 화면을 칠하지 않는다).
const watchThemes = (on: On) => {
  const seen: string[] = []
  on('theme.set', (_, e) => {
    const label = (e.colors as { label?: string } | undefined)?.label ?? '?'
    seen.push(label)

    return { value: { isDrawn: true, requestId: 'test' } } as never
  })
  on('theme.clear', () => {
    seen.push('clear')

    return { value: { isDrawn: false, reason: 'test' } } as never
  })

  // 테스트용 저장소: 세션 사이 저장을 메모리로 흉내 낸다.
  const store = new Map<string, unknown>()
  on('store.set', (_, e) => {
    store.set(e.key, e.value)

    return { value: undefined } as never
  })
  on('store.get', (_, e) => ({ value: store.get(e.key) }) as never)
  on('ui.toast', () => ({ value: undefined }) as never)

  // 열린 패널 기록
  const opened: string[] = []
  on('ui.open', (_, e) => {
    opened.push(e.id)

    return { value: { isPlaced: true } } as never
  })

  return { seen, store, opened }
}

// 응답 언어 설정을 흉내 내고 세션 시작을 돌린 뒤, 우클릭 메뉴 문구를 읽는다.
const menuTextWith = async ($: Engine, on: On, language: string | undefined) => {
  watchThemes(on)
  on('settings.read', () => ({ value: language === undefined ? {} : { language } }) as never)
  on('clock.every', () => ({ value: undefined }) as never)
  on('session.start', ($$, e, next) => next(e).catch(() => ({ cwd: '/tmp' })) as never)
  // 세션 시작을 한 번 돌려 응답 언어 설정을 읽게 한다.
  await ($ as unknown as { session: { start: (e: unknown) => Promise<unknown> } }).session
    .start({ cwd: '/tmp', surface: 'desktop', isInteractive: true })
    .catch(() => undefined)
  const ui = await $.ui.mount({ plugin: 'theme-switcher', surface: 'desktop', component: 'ContextMenu', props: {} })
  const text = JSON.stringify(await ui.find({ type: 'Button', key: 'theme-panel' }))
  await ui.unmount()

  return text
}

test('응답 언어가 한국어면 한국어 문구', async ($, on) => {
  const text = await menuTextWith($, on, 'korean')
  expect(text).toContain('테마 패널 열기')
})

test('응답 언어가 영어면 영어 문구', async ($, on) => {
  expect(await menuTextWith($, on, 'english')).toContain('Open theme panel')
})

test('응답 언어 설정이 없으면 영어 문구', async ($, on) => {
  expect(await menuTextWith($, on, undefined)).toContain('Open theme panel')
})

test('우클릭 메뉴에는 테마 패널 열기 한 줄만 있고, 누르면 패널이 열린다', async ($, on) => {
  const { opened, store } = watchThemes(on)
  const ui = await $.ui.mount({
    plugin: 'theme-switcher',
    surface: 'desktop',
    component: 'ContextMenu',
    props: {},
  })

  expect(await ui.find({ type: 'Button', key: 'pick-github-dark' })).toBeUndefined()
  await ui.press({ key: 'theme-panel' })

  expect(opened).toEqual(['theme-switcher'])
  expect(store.get('theme')).toBeUndefined()
  await ui.unmount()
})

test('Dreamy 계열 배경 장면이 그려지고, 다른 장면에는 끼어들지 않는다', async $ => {
  const mine = await $.ui.mount({
    plugin: 'theme-switcher',
    surface: 'desktop',
    component: 'Backdrop',
    props: { scene: 'dreamy-glow', plugin: 'theme-switcher', glass: { blur: 24, opacity: 0.55 } } as never,
  })
  const svg = await mine.find({ type: 'Svg' })
  expect(svg).toBeDefined()
  expect(JSON.stringify(svg)).toContain('radialGradient')
  await mine.unmount()

  const deep = await $.ui.mount({
    plugin: 'theme-switcher',
    surface: 'desktop',
    component: 'Backdrop',
    props: { scene: 'dreamy-contrast-glow', plugin: 'theme-switcher', glass: { blur: 24, opacity: 0.78 } } as never,
  })
  expect(JSON.stringify(await deep.find({ type: 'Svg' }))).toContain('#05070b')
  await deep.unmount()

  const other = await $.ui.mount({
    plugin: 'theme-switcher',
    surface: 'desktop',
    component: 'Backdrop',
    props: { scene: 'something-else', plugin: 'another-plugin', glass: { blur: 16, opacity: 0.6 } } as never,
  })
  expect(await other.find({ type: 'Svg' })).toBeUndefined()
  await other.unmount()
})

test('패널에서 테마를 차례로 고르면 ✓가 옮겨 가고, Default를 고르면 테마를 지운다', async ($, on) => {
  const { seen, store } = watchThemes(on)
  const ui = await $.ui.mount({
    plugin: 'theme-switcher',
    surface: 'desktop',
    component: 'Pane',
    requestId: 'theme-switcher',
    props: {} as never,
  })

  expect(JSON.stringify(await ui.find({ type: 'Button', key: 'pick-default' }))).toContain('✓')
  expect(await ui.find({ type: 'Button', key: 'pick-default-glass' })).toBeUndefined()

  const themes = [
    ['default-contrast', 'Default Contrast'],
    ['github-dark', 'GitHub Dark'],
    ['github-dark-contrast', 'GitHub Dark Contrast'],
    ['dreamy', 'Dreamy'],
    ['dreamy-contrast', 'Dreamy Contrast'],
  ] as const

  for (const [id, label] of themes) {
    await ui.press({ key: `pick-${id}` })
    expect(store.get('theme')).toBe(id)
    expect(seen.at(-1)).toBe(label)
    expect(JSON.stringify(await ui.find({ type: 'Button', key: `pick-${id}` }))).toContain('✓')
    expect(JSON.stringify(await ui.find({ type: 'Button', key: 'pick-default' }))).not.toContain('✓')
  }

  await ui.press({ key: 'pick-default' })
  expect(store.get('theme')).toBe('default')
  expect(seen.at(-1)).toBe('clear')
  await ui.unmount()
})
