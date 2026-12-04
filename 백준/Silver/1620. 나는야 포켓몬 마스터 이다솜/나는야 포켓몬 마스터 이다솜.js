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
  const [q, ...l] = input;
  const [N, M] = q.split(' ').map(Number);

  const map = new Map();
  for (let i = 0; i < N; i++) {
    map.set(l[i], `${i + 1}`);
    map.set(`${i + 1}`, l[i]);
  }

  const result = [];
  for (let i = N; i < N + M; i++) {
    const cur = l[i];
    result.push(map.get(cur));
  }

  return result.join('\n');
};

//! 정답 출력
console.log(answer());
