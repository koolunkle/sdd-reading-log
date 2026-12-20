# SDD Workflow Example

코딩 에이전트를 활용한 Spec-Driven Development(SDD) 워크플로 예제입니다.
Constitution, Feature Spec, Implementation, Validation으로 이어지는 개발 사이클의 산출물과 이를 생성하는 에이전트 스킬을 포함합니다.

## 용도

| 용도 | 설명 |
| --- | --- |
| 학습 | Phase 1 사이클이 완료된 상태입니다. `specs/`와 커밋 기록에서 단계별 산출물을 확인할 수 있습니다. |
| 실습 | Phase 2부터 같은 사이클을 직접 진행할 수 있습니다. |
| 템플릿 | `AGENTS.md`와 `.claude/skills/`를 다른 프로젝트에 복사해 같은 워크플로를 적용할 수 있습니다. |

## 예제 애플리케이션: ReadingLog

읽은 책과 읽을 책을 기록하는 웹 애플리케이션으로, 워크플로 실습을 위한 소재입니다.

### Stakeholder Input

Constitution 작성 시 에이전트가 참고하는 입력 자료입니다. 실제 프로젝트에서는 요구사항 문서, 회의록, 이슈 목록 등이 해당합니다.

- 개발: 외부 의존성 없이 Node.js만으로 실행되어야 한다.
- 기획: 읽은 책과 읽을 책을 기록하고, 읽기 상태별로 조회할 수 있어야 한다.
- 디자인: 모바일 화면을 지원해야 한다.

### 실행

Node.js 22 이상이 필요하며, 외부 의존성은 없습니다.

```bash
npm start   # http://localhost:3000
npm test
```

## 디렉터리 구조

```text
README.md                 프로젝트 개요, 워크플로, 적용 방법
AGENTS.md                 코딩 에이전트 공통 작업 규칙 (CLAUDE.md에서 참조)
CHANGELOG.md              변경 이력
specs/
  mission.md              ┐
  tech-stack.md           ├ Constitution: 프로젝트의 원칙과 방향
  roadmap.md              ┘ Phase 단위 구현 순서
  2026-12-20-book-list/   Feature Spec (기능별 디렉터리)
    requirements.md         범위, 결정 사항, 맥락
    plan.md                 작업 그룹 목록
    validation.md           완료 기준과 검증 결과
.claude/skills/           에이전트 스킬
  constitution/             Constitution 작성
  feature-spec/             다음 Phase의 Feature Spec 작성
  changelog/                CHANGELOG.md 갱신
src/                      애플리케이션 코드
tests/                    자동 테스트
```

## 워크플로

| 단계 | 주기 | 산출물 |
| --- | --- | --- |
| 1. Constitution | 프로젝트 시작 시 | `mission.md`, `tech-stack.md`, `roadmap.md` |
| 2. Feature Spec | Phase마다 | `requirements.md`, `plan.md`, `validation.md` |
| 3. Implementation | Phase마다 | 코드, 테스트 |
| 4. Validation | Phase마다 | `validation.md`의 검증 결과 |
| 5. Merge | Phase마다 | `CHANGELOG.md`, `roadmap.md` 갱신 |

각 단계는 아래 프롬프트로 시작하며, 스킬이 있는 단계는 스킬 이름으로 호출합니다.

### 1. Constitution

```text
constitution 스킬로 Constitution을 작성해 줘. README.md의 Stakeholder Input을 참고해.
```

에이전트는 파일을 작성하기 전에 미션, 기술 스택, 우선순위를 질문합니다.

### 2. Feature Spec

```text
feature-spec 스킬로 다음 Phase를 진행해.
```

Phase 브랜치를 만들고 범위, 결정 사항, 맥락을 질문한 뒤 `specs/YYYY-MM-DD-<feature>/`에 문서 세 개를 작성합니다.
구현에 들어가기 전에 사양을 검토하고 보완합니다.

### 3. Implementation

```text
specs/<feature>/plan.md의 작업 그룹을 구현해.
```

### 4. Validation

```text
specs/<feature>/validation.md의 항목을 확인하고 검증 결과를 기록해.
```

구현을 변경하면 관련 사양도 함께 갱신합니다.

```text
헤더를 별도 컴포넌트로 분리하고, 이 결정을 requirements.md에 반영해.
```

### 5. Merge

```text
changelog 스킬로 CHANGELOG.md를 갱신하고, roadmap.md에 Phase 완료를 표시한 뒤 main에 병합해.
```

### Replanning

구현 중 확인된 내용이나 기술 스택 변경은 사양에 반영합니다.

```text
구현 과정에서 사양이 불명확했던 부분이 있으면 사양을 보완해.
테스트 프레임워크를 변경할 거야. tech-stack.md와 관련 Feature Spec, 코드를 함께 갱신해.
```

## 실습

Phase 1이 완료된 상태이며, 다음 단계는 Phase 2(읽기 상태)입니다.
`git log --oneline`으로 단계별 커밋을 확인한 뒤 워크플로 2단계부터 진행합니다.

## 다른 프로젝트에 적용

1. `.claude/skills/`, `AGENTS.md`, `CLAUDE.md`를 대상 프로젝트에 복사합니다. Claude Code 외의 에이전트는 `AGENTS.md`를 참조하며, 스킬 파일은 프롬프트로 사용할 수 있습니다.
2. 요구사항 문서, 기존 README, TODO, 이슈 목록 등 입력 자료를 준비합니다.
3. Constitution을 작성합니다. 기존 프로젝트는 코드와 문서를 분석해 현재 상태를 반영하도록 요청합니다.

   ```text
   constitution 스킬로 Constitution을 작성해 줘. 기존 코드와 README, TODO.md를 분석해서 현재 상태를 반영해.
   ```

4. `AGENTS.md`의 테스트 명령을 대상 프로젝트에 맞게 수정합니다.
5. Phase마다 워크플로 2~5단계를 반복합니다.

## 원칙

- **사양은 파일로 관리한다.** 세션이 바뀌거나 에이전트를 교체해도 `specs/`로 맥락이 유지된다.
- **작성 전에 질문한다.** 에이전트가 불확실한 내용을 추측으로 채우지 않는다.
- **Phase 하나에 브랜치 하나, Feature Spec 하나를 둔다.**
- **코드와 사양을 함께 변경한다.** 둘이 어긋나면 사양은 기준으로서 역할을 잃는다.
- **반복되는 프롬프트는 스킬로 만든다.** 워크플로가 특정 도구가 아닌 파일로 남는다.

## 참고 자료

- [Spec-Driven Development with Coding Agents](https://www.deeplearning.ai/short-courses/spec-driven-development-with-coding-agents/): DeepLearning.AI × JetBrains 강좌
- [https-deeplearning-ai/sc-spec-driven-development-files](https://github.com/https-deeplearning-ai/sc-spec-driven-development-files): 강좌 실습 저장소
