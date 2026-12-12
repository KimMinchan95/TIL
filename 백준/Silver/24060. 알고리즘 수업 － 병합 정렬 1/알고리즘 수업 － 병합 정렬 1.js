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
  const [N, K, ...A] = input;
  const tmp = new Array(N);
  let count = 0;
  let answer = -1;

  const mergeSort = (p, r) => {
    if (p >= r) return;
    const q = Math.floor((p + r) / 2);
    mergeSort(p, q);
    mergeSort(q + 1, r);
    merge(p, q, r);
  };

  const merge = (p, q, r) => {
    let i = p;
    let j = q + 1;
    let t = 0;
    while (i <= q && j <= r) {
      if (A[i] <= A[j]) {
        tmp[t++] = A[i++];
      } else {
        tmp[t++] = A[j++];
      }
    }
    while (i <= q) {
      tmp[t++] = A[i++];
    }
    while (j <= r) {
      tmp[t++] = A[j++];
    }
    i = p;
    t = 0;
    while (i <= r) {
      A[i] = tmp[t++];
      count++;
      if (count === K) {
        answer = A[i];
        return;
      }
      i++;
    }
  };

  mergeSort(0, N - 1);
  return answer;
};

//! 정답 출력
const sol = solve();
console.log(sol);
