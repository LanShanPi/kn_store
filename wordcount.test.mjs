import assert from 'node:assert/strict';
import test from 'node:test';

import { countWords, words } from './wordcount.mjs';

test('empty input has no words', () => {
  assert.equal(countWords(''), 0);
  assert.deepEqual(words(''), []);
});

test('whitespace-only input has no words', () => {
  assert.equal(countWords('   '), 0);
  assert.equal(countWords('\t'), 0);
  assert.equal(countWords('\n'), 0);
  assert.equal(countWords(' \t\n\r\u00a0 '), 0);
});

test('repeated whitespace between words does not inflate the count', () => {
  assert.equal(countWords('hello   world'), 2);
  assert.equal(countWords('one\ttwo\nthree'), 3);
  assert.equal(countWords('  leading and trailing  '), 3);
  assert.equal(countWords('a \t\n  b'), 2);
});

test('words() returns runs of non-whitespace in order', () => {
  assert.deepEqual(words('hello   world'), ['hello', 'world']);
  assert.deepEqual(words('  a\tb\n c  '), ['a', 'b', 'c']);
  assert.equal(words('one two three').length, 3);
});

test('punctuation and mixed-case text still count by whitespace runs', () => {
  assert.equal(countWords('Hello, world!'), 2);
  assert.equal(countWords("don't stop"), 2);
});

test('non-string input is rejected', () => {
  assert.throws(() => countWords(undefined), TypeError);
  assert.throws(() => words(42), TypeError);
});
