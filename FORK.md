# dalsoop/grok-bot-0.18-reconstructed

[b-nnett/grok-bot-0.18-reconstructed](https://github.com/b-nnett/grok-bot-0.18-reconstructed) 포크.
기본 표시 언어는 한국어이고, 설정에서 English로 바꿀 수 있습니다.

| | |
|---|---|
| GitHub | https://github.com/dalsoop/grok-bot-0.18-reconstructed |
| Default locale | `ko` |
| Toggle | Settings → General → Display language |
| Persistence | `localStorage` key `grok-bot.locale` |

## What is Koreanized

기본 `npm run package`는 재구성한 `frontend/`를 넣습니다. 배포본 렌더러를 유지하려면 `npm run package:fidelity`를 씁니다.

| Surface | Where it shows |
|--------|--------|
| 설정·라우터·사이드바·계정 메뉴·온보딩 | 기본 패키지 (`frontend/` + `LocaleProvider`) |
| 언어 토글 | 설정 → 일반 → 표시 언어 (`ko` 기본) |

영어 식별자·제품명 `Grok Bot`·공급자 이름(Cursor, Claude Code, Codex, OpenRouter)은 유지합니다.

## Build

```bash
export PATH="/opt/homebrew/opt/node@26/bin:$PATH"
git lfs install
git lfs pull
npm ci
npm run bootstrap
npm test
npm run package
open "dist/Grok Bot 0.18 Reconstructed.app"
```

Node 26.5.x가 필요합니다.
