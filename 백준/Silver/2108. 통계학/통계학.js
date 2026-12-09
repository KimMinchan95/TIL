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
  const n = input.shift();

  const a1 = Math.round(input.reduce((acc, cur) => acc + cur, 0) / n);
  const a2 = input.sort((a, b) => a - b)[Math.floor(n / 2)];
  const map = new Map();
  for (let i = 0; i < n; i++) {
    const cur = input[i];
    if (map.has(cur)) {
      map.set(cur, map.get(cur) + 1);
    } else {
      map.set(cur, 1);
    }
  }
  const list = [];
  for (const cur of map) {
    list.push(cur);
  }
  list.sort((a, b) => {
    if (a[1] === b[1]) {
      return a[0] - b[0];
    }
    return b[1] - a[1];
  });
  const a3 =
    list.length === 1
      ? list[0][0]
      : list[0][1] === list[1][1]
      ? list[1][0]
      : list[0][0];
  const arr = list.map((cur) => cur[0]).sort((a, b) => a - b);
  const a4 = Math.abs(arr[arr.length - 1] - arr[0]);

  return [a1, a2, a3, a4].join('\n');
};

//! 정답 출력
const sol = solve();
console.log(sol);
