import { LIMITS } from './books.js';

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function renderPage(books, { errors = [], input = {} } = {}) {
  const items = books.length
    ? `<ul class="books">${books
        .map((b) => `<li><strong>${escapeHtml(b.title)}</strong>${b.author ? ` <span>${escapeHtml(b.author)}</span>` : ''}</li>`)
        .join('')}</ul>`
    : '<p class="empty">아직 기록한 책이 없습니다.</p>';

  const errorBox = errors.length
    ? `<div class="errors" role="alert"><ul>${errors.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul></div>`
    : '';

  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ReadingLog</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 0 auto; padding: 1rem; line-height: 1.5; }
  form { display: grid; gap: .5rem; margin-bottom: 1.5rem; }
  input, button { font: inherit; padding: .5rem; box-sizing: border-box; width: 100%; }
  .errors { color: #b00020; }
  .books { padding-left: 1.2rem; overflow-wrap: anywhere; }
  .books span { color: #555; }
  .empty { color: #555; }
</style>
</head>
<body>
<h1>ReadingLog</h1>
${errorBox}
<form method="post" action="/books">
  <label for="title">제목</label>
  <input id="title" name="title" required maxlength="${LIMITS.title}" value="${escapeHtml(input.title ?? '')}">
  <label for="author">저자 (선택)</label>
  <input id="author" name="author" maxlength="${LIMITS.author}" value="${escapeHtml(input.author ?? '')}">
  <button type="submit">추가</button>
</form>
${items}
</body>
</html>`;
}
