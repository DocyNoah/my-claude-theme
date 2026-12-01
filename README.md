# my-claude-theme

Claude 데스크톱 앱용 테마 모음입니다. 채팅에서 우클릭해서 테마 패널을 열고, 원하는 테마를 고르면 됩니다.

## 설치

**데스크톱 앱**

1. 입력창 옆 **+** → **Plugins**
2. **Add marketplace**에 `DocyNoah/my-claude-theme` 입력
3. **Add plugin**에서 `theme-switcher` 설치

**터미널 (Claude Code)**

```
/plugin install theme-switcher --marketplace DocyNoah/my-claude-theme
```

`Add marketplace?`에 `y`, 설치 범위는 그대로 Enter.

설치 후 새로 여는 세션부터 적용됩니다. 이미 열려 있는 세션에는 앱을 완전히 종료(⌘Q)했다가 다시 켜면 적용됩니다.

## 사용법

1. 채팅에서 우클릭 → **Open theme panel** (한국어 설정이면 **테마 패널 열기**)
2. 패널에서 테마 선택

고른 테마는 저장되어 모든 세션에 적용됩니다.

## 테마

| 테마 | 특징 | 모드 |
|---|---|---|
| Default | 앱 기본 | 라이트·다크 |
| Default Contrast | 진한 테두리, 파란 섹션명 | 라이트·다크 |
| GitHub Dark | GitHub 팔레트 | 다크 전용 |
| GitHub Dark Contrast | 파란 섹션명 | 다크 전용 |
| Dreamy | 은은한 빛 배경, 유리 패널 | 다크 전용 |
| Dreamy Contrast | 더 높은 대비 | 다크 전용 |

다크 전용 테마를 고르면 앱이 다크 모드로 바뀝니다.

## 언어

패널 문구는 Claude 응답 언어 설정(`~/.claude/settings.json`의 `language`)을 따릅니다. 한국어면 한국어, 그 밖에는 영어로 나옵니다.

## 삭제

```
claude plugin uninstall theme-switcher
```

## 출처

- GitHub Dark 계열 색은 [claude-themes의 GitHub Dark Default](https://claude-themes.skynettheone.me/themes/github-dark-default/)를 참고했고, 원래 팔레트는 [GitHub Primer VS Code 테마](https://github.com/primer/github-vscode-theme)(MIT License)입니다.
- `hooks/make-colors.js`는 Claude Code의 mod 작성 도구에 포함된 색상 계산 파일입니다.
