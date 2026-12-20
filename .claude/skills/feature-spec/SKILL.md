---
name: feature-spec
description: specs/roadmap.md에서 다음 미완료 단계를 찾아 git 브랜치를 만들고, 사용자를 인터뷰한 뒤 specs/YYYY-MM-DD-기능명/ 폴더에 requirements.md, plan.md, validation.md를 쓴다. 사용자가 "기능 사양", "feature spec", "다음 단계", "다음 기능 시작"을 말하거나 /feature-spec을 호출할 때 사용한다.
---

# Feature Spec

## 1. 다음 단계 찾기

`specs/roadmap.md`에서 항목이 모두 `[ ]`인 첫 번째 `## Phase N` 섹션을 찾는다. 사용자가 다른 단계를 지정하면 그것을 쓴다.

## 2. 브랜치 만들기

작업 트리가 깨끗한지 확인한 뒤:

```bash
git checkout -b phase-N-<kebab-name>
```

## 3. 인터뷰 (파일 작성 전)

`AskUserQuestion`으로 **3개 질문을 한 번에** 묻는다.

| 헤더 | 질문 초점 |
| --- | --- |
| **Scope** | 무엇을 하고 무엇을 하지 않는가, 데이터 필드와 형태 |
| **Decisions** | 저장 방식, 화면 패턴, 검증 규칙 등 구현 선택 |
| **Context** | 문구 톤, 제약, 열린 질문 |

답을 모두 받기 전에는 파일을 쓰지 않는다.

## 4. Constitution 읽기

`specs/mission.md`, `specs/tech-stack.md`, 그리고 이전 기능 사양 폴더들을 읽고 관례를 따른다.

## 5. 사양 폴더 만들기

`specs/YYYY-MM-DD-<feature-name>/` (오늘 날짜)

### `requirements.md`

- **범위**: 포함 / 제외, 데이터 필드 표
- **결정 사항**: 선택과 이유 (인터뷰 답변에서)
- **맥락**: 따라야 할 규칙과 기존 패턴

### `plan.md`

- 번호가 매겨진 작업 그룹 (예: 데이터 → 화면 → 서버 → 테스트)
- 그룹마다 번호가 매겨진 하위 작업. 각 그룹은 따로 구현·확인할 수 있어야 한다.

### `validation.md`

- **자동 검증**: 테스트 명령이 통과하고, 테스트에 들어가야 할 구체적 항목 (체크박스)
- **수동 확인**: 직접 해 볼 동작과 경계 상황 (체크박스)
- **완료 정의**: 병합 조건
- **검증 결과**: 비워 두고 검증 단계에서 채운다

## 제약

- `specs/tech-stack.md`에 없는 의존성은 사용자 승인 없이 추가하지 않는다.
- 기능 범위는 혼자 배포할 수 있을 만큼 작게 유지한다.
- 사양만 쓰고 구현은 하지 않는다. 사용자가 검토한 뒤 구현을 요청한다.
