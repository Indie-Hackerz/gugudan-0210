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

function generateAllGugudan(start = 2, end = 9) {
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end > 9 || start > end) {
    throw new Error('시작/끝 단은 1부터 9 사이 정수여야 하며 시작이 끝보다 클 수 없습니다.');
  }

  const blocks = [];
  for (let dan = start; dan <= end; dan += 1) {
    blocks.push(generateGugudan(dan));
  }
  return blocks;
}

if (require.main === module) {
  const input = process.argv[2];

  try {
    if (!input) {
      const all = generateAllGugudan(2, 9);
      const text = all
        .map((lines, idx) => [`[${idx + 2}단]`, ...lines].join('\n'))
        .join('\n\n');
      console.log(text);
      process.exit(0);
    }

    const dan = Number(input);
    const lines = generateGugudan(dan);
    console.log(lines.join('\n'));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = { generateGugudan, generateAllGugudan };
