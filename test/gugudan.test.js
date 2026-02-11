const test = require('node:test');
const assert = require('node:assert/strict');
const { generateGugudan, generateAllGugudan } = require('../src/index');

test('3단 생성', () => {
  const result = generateGugudan(3);
  assert.equal(result[0], '3 x 1 = 3');
  assert.equal(result[8], '3 x 9 = 27');
  assert.equal(result.length, 9);
});

test('범위 밖 입력은 에러', () => {
  assert.throws(() => generateGugudan(10), /1부터 9 사이 정수/);
});

test('전체 단(2~9단) 생성', () => {
  const result = generateAllGugudan(2, 9);
  assert.equal(result.length, 8);
  assert.equal(result[0][0], '2 x 1 = 2');
  assert.equal(result[7][8], '9 x 9 = 81');
});

test('잘못된 범위는 에러', () => {
  assert.throws(() => generateAllGugudan(9, 2), /시작\/끝 단은 1부터 9 사이 정수/);
});
