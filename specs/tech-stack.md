# Tech Stack

## 선택

| 영역 | 선택 | 이유 |
| --- | --- | --- |
| 런타임 | Node.js 22+ | 이해관계자 요구: Node.js만으로 실행 |
| 언어 | JavaScript (ES Modules) | 빌드 단계 없이 바로 실행 |
| 서버 | `node:http` | 런타임 의존성 0개 |
| 화면 | 서버에서 그리는 HTML + CSS | 클라이언트 JS 없이도 동작 |
| 저장소 | JSON 파일 (`data/books.json`) | 개인용이라 DB가 필요 없음 |
| 테스트 | `node:test` + `node:assert` | 내장 도구, `npm test`로 실행 |

## 규칙

- 런타임 의존성을 추가하려면 사용자 승인을 받는다.
- 모든 사용자 입력은 서버에서 검증하고, HTML에 출력할 때 이스케이프한다.
- 화면은 반응형으로 만든다 (모바일 폭 360px 기준).
- 새 기능은 `tests/`에 자동 테스트를 함께 추가한다.

## 명령

- 실행: `npm start` (포트는 `PORT` 환경 변수, 기본 3000)
- 검증: `npm test`
