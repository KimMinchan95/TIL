const TYPES = {
  SINGLE: 'SINGLE',
  ROW: 'ROW',
  COL: 'COL',
};

// ** 파일 읽는 방식들 ** //
const fileRead = (type) => {
  // 로컬인지에 대한 설정
  const localPath = './question.txt';
  const testPath = '/dev/stdin';
  const isTest = process.platform === 'linux';
  const filePath = isTest ? testPath : localPath;

  const fileRead = require('fs').readFileSync(filePath);
  // 한개
  if (type === TYPES.SINGLE) return fileRead.toString().trim();
  // 한줄
  if (type === TYPES.ROW) return fileRead.toString().split(' ');
  // Column
  if (type === TYPES.COL) return fileRead.toString().trim().split('\n');

  throw new Error('파일 읽는 방식 다시 확인해라');
};

//! 풀이
const answer = () => {
  //! 파일 읽기
  const input = fileRead(TYPES.COL);
  const [_, l1, l2] = input;
  const s1 = new Set(l1.split(' '));
  const s2 = new Set(l2.split(' '));

  let cnt = 0;
  for (const n of s1) {
    if (!s2.has(n)) {
      cnt++;
    }
  }
  for (const n of s2) {
    if (!s1.has(n)) {
      cnt++;
    }
  }

  return cnt;
};

//! 정답 출력
console.log(answer());
