import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomUUID } from 'node:crypto';

export const LIMITS = { title: 100, author: 60 };

export function validateBook(input) {
  const title = String(input.title ?? '').trim();
  const author = String(input.author ?? '').trim();
  const errors = [];
  if (!title) errors.push('제목을 입력하세요.');
  if (title.length > LIMITS.title) errors.push(`제목은 ${LIMITS.title}자 이하로 입력하세요.`);
  if (author.length > LIMITS.author) errors.push(`저자는 ${LIMITS.author}자 이하로 입력하세요.`);
  return { errors, value: { title, author } };
}

// file이 없으면 메모리에만 저장한다 (테스트용).
export function createBookStore(file) {
  let books = [];
  if (file) {
    try {
      books = JSON.parse(readFileSync(file, 'utf8'));
    } catch (err) {
      // 파일이 없으면 빈 목록으로 시작, 깨진 파일은 덮어쓰지 않도록 그대로 실패시킨다.
      if (err.code !== 'ENOENT') throw err;
    }
  }

  return {
    list: () => books.toReversed(),
    add(input) {
      const { errors, value } = validateBook(input);
      if (errors.length) return { errors };
      const book = { id: randomUUID(), ...value, addedAt: new Date().toISOString() };
      books.push(book);
      if (file) {
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, JSON.stringify(books, null, 2));
      }
      return { book };
    },
  };
}
