function generateGugudan(dan) {
  if (!Number.isInteger(dan) || dan < 1 || dan > 9) {
    throw new Error('1부터 9 사이 정수를 입력하세요.');
  }

  const lines = [];
  for (let i = 1; i <= 9; i += 1) {
    lines.push(`${dan} x ${i} = ${dan * i}`);
  }
  return lines;
}

if (require.main === module) {
  const input = process.argv[2];
  if (!input) {
    console.log('사용법: npm start -- <단수(1-9)>');
    process.exit(0);
  }

  const dan = Number(input);
  try {
    const lines = generateGugudan(dan);
    console.log(lines.join('\n'));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = { generateGugudan };
