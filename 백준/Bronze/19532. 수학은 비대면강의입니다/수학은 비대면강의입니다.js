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
  const input = fileRead(TYPES.ROW).map(Number);

  const [a, b, c, d, e, f] = input;

  for (let x = -999; x <= 999; x++) {
    for (let y = -999; y <= 999; y++) {
      const q1 = a * x + b * y === c;
      const q2 = d * x + e * y === f;
      if (q1 && q2) {
        return `${x} ${y}`;
      }
    }
  }
};

//! 정답 출력
console.log(answer());
