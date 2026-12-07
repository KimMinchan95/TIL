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
  input.shift();

  const deck = {};
  let head = 0;
  let tail = 0;

  const COMMAND = {
    1: (x) => {
      deck[--head] = x;
    },
    2: (x) => {
      deck[tail++] = x;
    },
    3: () => {
      if (head === tail) return -1;
      const val = deck[head];
      delete deck[head++];
      return val;
    },
    4: () => {
      if (head === tail) return -1;
      const val = deck[--tail];
      delete deck[tail];
      return val;
    },
    5: () => {
      return tail - head;
    },
    6: () => {
      return head === tail ? 1 : 0;
    },
    7: () => {
      return head === tail ? -1 : deck[head];
    },
    8: () => {
      return head === tail ? -1 : deck[tail - 1];
    },
  };

  return input
    .reduce((acc, cur) => {
      const [c, n] = cur.split(' ').map(Number);
      const r = COMMAND[c](n);
      if (r !== undefined) {
        acc.push(r);
      }
      return acc;
    }, [])
    .join('\n');
};

//! 정답 출력
const sol = solve();
console.log(sol);
