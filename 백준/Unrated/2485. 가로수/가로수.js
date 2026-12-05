const fs = require('fs');

const TYPES = {
  SINGLE: 'SINGLE', // 한 토큰(문자열)
  NUM: 'NUM', // 한 숫자
  ROW: 'ROW', // 공백 구분 문자열 배열
  NUMS: 'NUMS', // 공백/개행 구분 숫자 배열 (N개 입력에 유용)
  LINES: 'LINES', // 줄 단위 문자열 배열
};

const readInput = (type = TYPES.SINGLE) => {
  const localPath = './question.txt';
  const isLinux = process.platform === 'linux';
  const filePath = isLinux || !fs.existsSync(localPath) ? 0 : localPath;

  const raw = fs.readFileSync(filePath, 'utf8').trim();

  switch (type) {
    case TYPES.SINGLE:
      return raw;
    case TYPES.NUM:
      return Number(raw);
    case TYPES.ROW:
      return raw === '' ? [] : raw.split(/ +/);
    case TYPES.NUMS:
      return raw === '' ? [] : raw.trim().split(/\s+/).map(Number);
    case TYPES.LINES:
      return raw === '' ? [] : raw.split(/\r?\n/);
    default:
      throw new Error(`알 수 없는 입력 타입입니다: ${type}`);
  }
};

//! 풀이
const solve = () => {
  const input = readInput(TYPES.NUMS);
  input.shift();
  const diffList = [];
  for (let i = 1; i < input.length; i++) {
    diffList.push(input[i] - input[i - 1]);
  }
  diffList.sort((a, b) => b - a);

  const gcd = (a, b) => {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };

  let num = diffList[0];
  for (let i = 1; i < diffList.length; i++) {
    num = gcd(num, diffList[i]);
  }

  return diffList.reduce((acc, cur) => {
    return acc + cur / num - 1;
  }, 0);
};

//! 정답 출력
const sol = solve();
console.log(sol);
