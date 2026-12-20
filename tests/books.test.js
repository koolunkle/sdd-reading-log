import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createBookStore, validateBook } from '../src/books.js';

test('빈 제목과 공백만 있는 제목은 거부된다', () => {
  assert.deepEqual(validateBook({ title: '' }).errors, ['제목을 입력하세요.']);
  assert.deepEqual(validateBook({ title: '   ' }).errors, ['제목을 입력하세요.']);
});

test('길이 제한: 제목 100자, 저자 60자', () => {
  assert.equal(validateBook({ title: 'a'.repeat(100), author: 'b'.repeat(60) }).errors.length, 0);
  assert.equal(validateBook({ title: 'a'.repeat(101) }).errors.length, 1);
  assert.equal(validateBook({ title: 'ok', author: 'b'.repeat(61) }).errors.length, 1);
});

test('앞뒤 공백은 제거되어 저장된다', () => {
  const { book } = createBookStore().add({ title: '  데미안 ', author: ' 헤르만 헤세  ' });
  assert.equal(book.title, '데미안');
  assert.equal(book.author, '헤르만 헤세');
});

test('목록은 최신순이다', () => {
  const store = createBookStore();
  store.add({ title: '첫 번째' });
  store.add({ title: '두 번째' });
  assert.deepEqual(store.list().map((b) => b.title), ['두 번째', '첫 번째']);
});

test('파일에 저장하고 다시 읽을 수 있다', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'readinglog-')), 'nested', 'books.json');
  createBookStore(file).add({ title: '코스모스', author: '칼 세이건' });
  assert.deepEqual(createBookStore(file).list().map((b) => b.title), ['코스모스']);
});

test('깨진 저장 파일은 덮어쓰지 않고 실패한다', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'readinglog-')), 'books.json');
  writeFileSync(file, '{ broken');
  assert.throws(() => createBookStore(file), SyntaxError);
});
