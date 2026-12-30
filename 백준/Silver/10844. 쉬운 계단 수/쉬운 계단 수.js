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
  const n = readInput(TYPES.NUM);
  const MOD = 1_000_000_000n;

  let prev = Array(10).fill(1n);
  prev[0] = 0n;

  for (let len = 2; len <= n; len++) {
    const cur = Array(10).fill(0n);

    for (let d = 0; d <= 9; d++) {
      if (d > 0) cur[d] += prev[d - 1];
      if (d < 9) cur[d] += prev[d + 1];
      cur[d] %= MOD;
    }

    prev = cur;
  }

  let answer = prev.reduce((acc, cur) => acc + cur, 0n) % MOD;

  return answer.toString();
};

//! 정답 출력
const sol = solve();
console.log(sol);
