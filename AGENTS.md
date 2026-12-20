# 에이전트 작업 규칙

이 프로젝트는 사양 중심 개발(SDD)을 따릅니다. 어떤 코딩 에이전트든 아래 규칙을 지킵니다.

## 작업 전에

- `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`를 먼저 읽습니다.
- 진행 중인 기능이 있으면 해당 `specs/YYYY-MM-DD-*/` 폴더의 문서 3개를 읽습니다.

## 작업 중에

- 사양에 없는 기능을 구현하지 않습니다. 필요하면 먼저 사양을 고치자고 제안합니다.
- 코드를 바꾸며 결정이 생기거나 바뀌면 `requirements.md`나 `plan.md`에도 반영합니다.
- 사용자 승인 없이 새 의존성을 추가하지 않습니다 (`specs/tech-stack.md` 참고).
- 파일을 새로 쓰기 전에 불확실한 점은 질문합니다.

## 병합 전에

- `npm test`가 통과해야 합니다.
- `validation.md`의 항목을 확인하고 "검증 결과"를 채웁니다.
- `roadmap.md`에서 해당 단계를 완료로 표시하고 `changelog` 스킬로 CHANGELOG.md를 갱신합니다.
