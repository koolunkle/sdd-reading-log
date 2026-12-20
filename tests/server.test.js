import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';
import { createBookStore } from '../src/books.js';

let server, base;

before(async () => {
  server = createApp(createBookStore());
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

const post = (fields) =>
  fetch(`${base}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(fields),
    redirect: 'manual',
  });

test('GET / 는 빈 목록 안내와 폼을 보여 준다', async () => {
  const res = await fetch(base);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /아직 기록한 책이 없습니다/);
  assert.match(html, /<form method="post" action="\/books">/);
});

test('추가 성공 시 303 후 목록에 보인다', async () => {
  const res = await post({ title: '어린 왕자', author: '생텍쥐페리' });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/');
  assert.match(await (await fetch(base)).text(), /어린 왕자/);
});

test('검증 실패 시 400, 오류 문구와 입력값을 다시 보여 준다', async () => {
  const res = await post({ title: '', author: '남은 저자' });
  assert.equal(res.status, 400);
  const html = await res.text();
  assert.match(html, /제목을 입력하세요/);
  assert.match(html, /value="남은 저자"/);
});

test('HTML은 이스케이프된다', async () => {
  await post({ title: '<script>alert(1)</script>' });
  const html = await (await fetch(base)).text();
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.match(html, /&lt;script&gt;/);
});

test('10KB를 넘는 요청은 413', async () => {
  const res = await post({ title: 'a'.repeat(20_000) });
  assert.equal(res.status, 413);
});

test('없는 경로는 404', async () => {
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
