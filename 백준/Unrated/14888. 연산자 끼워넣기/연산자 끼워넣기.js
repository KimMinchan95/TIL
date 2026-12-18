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
  const input = readInput(TYPES.LINES);

  const n = Number(input[0]);
  const nums = input[1].split(' ').map(Number);
  const signs = input[2].split(' ').map(Number); // + - * /

  const calc = (a, b, signIdx) => {
    if (signIdx === 0) return a + b;
    if (signIdx === 1) return a - b;
    if (signIdx === 2) return a * b;
    if (signIdx === 3) return Math.trunc(a / b);
  };

  const answers = [];

  const fn = (cur, idx) => {
    if (idx === n) {
      answers.push(cur);
      return;
    }

    for (let i = 0; i < 4; i++) {
      if (signs[i] === 0) continue;
      signs[i]--;
      fn(calc(cur, nums[idx], i), idx + 1);
      signs[i]++;
    }
  };
  fn(nums[0], 1);

  return [Math.max(...answers), Math.min(...answers)].join('\n');
};

//! 정답 출력
const sol = solve();
console.log(sol);
