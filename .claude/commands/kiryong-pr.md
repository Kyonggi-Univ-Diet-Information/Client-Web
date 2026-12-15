---
name: kiryong-pr
description: |
  Creates a GitHub Pull Request by analyzing branch changes and filling in the project PR template.
  TRIGGER when: user invokes /kiryong-pr directly, or says 'PR 만들어줘', 'PR 작성해줘'.
---

# PR 생성

현재 브랜치의 변경사항을 분석하여 프로젝트 PR 템플릿에 맞는 Pull Request를 생성합니다.

## 작업 절차

1. `git log main...HEAD --oneline`과 `git diff main...HEAD`로 변경사항 전체를 파악한다.
2. 변경사항을 바탕으로 PR 내용을 작성한다.
3. `gh pr create` 명령으로 PR을 생성한다. push가 필요하면 먼저 push한다.

## PR 템플릿 작성 규칙

아래 템플릿 구조를 그대로 사용하며, 각 섹션을 다음 기준으로 채운다:

```
## #️⃣연관된 이슈

- close #<이슈 번호 (알 수 없으면 번호 없이 `- close #` 그대로 둔다)>

## 📝작업 내용

> 이번 PR에서 작업한 내용을 간략히 설명해주세요(이미지 첨부 가능)

- <변경한 것을 bullet point로, 한글로 작성>
- <무엇을 왜 했는지 중심으로>

### 스크린샷 (선택)

## 💬리뷰 요구사항(선택)

- <구현 상의 선택, 주의사항, 리뷰어가 알아야 할 맥락 등>
- <없으면 `-` 그대로 둔다>

```

- 모든 내용은 **한글**로 작성한다.
- 최대한 간략하게 쓴다. bullet 하나에 한 문장, 핵심만 적고 구현 세부사항을 늘어놓지 않는다.
- 가운데점(`·`)과 긴 구분선(`—`, `――`, `---` 등)을 쓰지 않는다. 나열은 쉼표나 `와/과`로, 부연은 문장을 나눠서 쓴다.
- 코드블럭은 가능한 쓰지 않는다. 파일명, 함수명 같은 식별자만 인라인 코드로 감싼다.
- 추측하지 말고 코드와 커밋 이력에서 파악된 사실만 기재한다.
- `Generated with Claude Code` 같은 AI 작성 표시는 PR 본문에 절대 포함하지 않는다.
- PR 제목은 `<type>(<scope>): <한 줄 요약 (한글)>` 형식으로 작성한다 (예: `fix(web): 리뷰 삭제 후 이미지 개수와 목록 캐시를 함께 무효화해요`).
  - `type`: `feat`, `fix`, `refactor`, `design`, `style`, `chore`, `docs`, `test`, `ci` 등 커밋 타입과 같다
  - `scope`: 변경된 앱이나 패키지 (`web`, `land`, `design-system`, `config`). 여러 곳에 걸치면 `*`

## 실행

```bash
gh pr create --title "<title>" --body "<filled template>"
```

base 브랜치는 `main`으로 한다.
