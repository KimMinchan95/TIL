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
  const [n, ...nums] = readInput(TYPES.NUMS);

  const dp = new Array(n);
  dp[0] = nums[0];
  dp[1] = nums[0] + nums[1];
  dp[2] = Math.max(nums[0] + nums[2], nums[1] + nums[2]);
  for (let i = 3; i < nums.length; i++) {
    dp[i] = Math.max(dp[i - 2], dp[i - 3] + nums[i - 1]) + nums[i];
  }

  return dp[n - 1];
};

//! 정답 출력
const sol = solve();
console.log(sol);
