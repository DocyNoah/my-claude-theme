// 테마 선택값: 'default'는 앱 원래 모습
export type ThemeId =
  | 'default'
  | 'default-contrast'
  | 'github-dark'
  | 'github-dark-contrast'
  | 'dreamy'
  | 'dreamy-contrast'

// 화면 문구 언어: Claude 응답 언어 설정이 한국어면 'ko', 그 밖에는 'en'
export type Lang = 'en' | 'ko'

declare module 'claude-code' {
  interface PluginState {
    'theme-switcher': { current: ThemeId; lang: Lang }
  }
}
