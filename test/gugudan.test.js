const test = require('node:test');
const assert = require('node:assert/strict');
const { generateGugudan } = require('../src/index');

test('3단 생성', () => {
  const result = generateGugudan(3);
  assert.equal(result[0], '3 x 1 = 3');
  assert.equal(result[8], '3 x 9 = 27');
  assert.equal(result.length, 9);
});

test('범위 밖 입력은 에러', () => {
  assert.throws(() => generateGugudan(10), /1부터 9 사이 정수/);
});
