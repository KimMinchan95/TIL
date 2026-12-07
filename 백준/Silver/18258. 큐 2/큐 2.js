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
  const [N, ...list] = input;

  const queue = [];
  let pointer = 0;
  const COMMAND = {
    push: (x) => {
      queue.push(x);
    },
    pop: () => {
      if (queue.length === pointer) {
        return -1;
      }
      return queue[pointer++];
    },
    size: () => {
      return queue.length - pointer;
    },
    empty: () => {
      return queue.length - pointer === 0 ? 1 : 0;
    },
    front: () => {
      if (queue.length - pointer === 0) return -1;
      return queue[pointer];
    },
    back: () => {
      if (queue.length - pointer === 0) return -1;
      return queue.at(-1);
    },
  };

  const result = [];

  for (let i = 0; i < list.length; i++) {
    const [c, n] = list[i].split(' ');
    const num = Number(n);

    const r = COMMAND[c](num);
    if (r !== undefined) {
      result.push(r);
    }
  }

  return result.join('\n');
};

//! 정답 출력
const sol = solve();
console.log(sol);
