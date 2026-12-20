# Plan: Phase 1 책 목록과 추가

각 그룹은 따로 구현하고 확인할 수 있다.

## 1. 프로젝트 골격

1.1 `package.json`에 `start`, `test` 스크립트 (`"type": "module"`)
1.2 `.gitignore`에 `data/`, `node_modules/`

## 2. 데이터 (`src/books.js`)

2.1 `validateBook(input)`: 공백 제거, 길이 검사, 오류 목록 반환
2.2 `createBookStore(file?)`: `list()`(최신순), `add(input)`
2.3 파일 경로가 있으면 JSON으로 저장·로드, 깨진 파일이면 예외

## 3. 화면 (`src/page.js`)

3.1 HTML 이스케이프 함수
3.2 목록, 빈 목록 안내, 추가 폼, 오류 영역을 그리는 `renderPage()`
3.3 모바일 폭에서도 읽기 좋은 CSS, 폼 입력마다 `<label>`

## 4. 서버 (`src/server.js`)

4.1 `GET /` → 목록 페이지
4.2 `POST /books` → 성공 303 `/`, 실패 400 + 오류, 10KB 초과 413
4.3 그 밖의 경로 404
4.4 직접 실행 시 `data/books.json`을 쓰는 저장소로 `PORT`(기본 3000)에서 시작

## 5. 테스트

5.1 `tests/books.test.js`: 검증 규칙, 최신순 정렬, 파일 저장·재로드
5.2 `tests/server.test.js`: 각 경로의 상태 코드, 추가 후 목록 반영, 이스케이프
