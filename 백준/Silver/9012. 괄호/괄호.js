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
  const [T, ...list] = input;

  const result = [];
  for (let i = 0; i < Number(T); i++) {
    const cur = list[i];

    const stack = [];
    let answer = null;
    for (let j = 0; j < cur.length; j++) {
      if (cur[j] === '(') {
        stack.push(cur[j]);
      } else {
        if (stack[stack.length - 1] === '(') {
          stack.pop();
        } else {
          answer = false;
          break;
        }
      }
    }

    if (answer === null && !stack.length) {
      result.push('YES');
    } else {
      result.push('NO');
    }
  }

  return result.join('\n');
};

//! 정답 출력
const sol = solve();
console.log(sol);
