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
  const [[N, M], list] = input.map((l) => l.split(' ').map(Number));

  let answer = 0;
  let [left, right] = [1, Math.max(...list)];

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    const get = list.reduce((acc, cur) => acc + (cur > mid ? cur - mid : 0), 0);

    if (get < M) {
      right = mid - 1;
    } else {
      left = mid + 1;
      answer = mid;
    }
  }

  return answer;
};

//! 정답 출력
console.log(answer());
