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
  const list = l.map((a) => [...a]);

  const arr = [];
  for (let r = 0; r <= N - 8; r++) {
    for (let c = 0; c <= M - 8; c++) {
      arr.push([r, c]);
    }
  }

  const chess = [];
  arr.forEach(([r, c]) => {
    const board = list.slice(r, r + 8).map((row) => row.slice(c, c + 8));
    const memo = board
      .map((row, idx) => {
        const line = idx % 2 === 1 ? [...row].reverse() : row;
        return line.join('');
      })
      .join('');
    chess.push(memo);
  });

  return chess.reduce((acc, cur) => {
    const s = cur[0];
    let cnt = 0;

    for (let i = 0; i < cur.length; i++) {
      if (i % 2) {
        if (cur[i] === s) cnt++;
      } else {
        if (cur[i] !== s) cnt++;
      }
    }

    const paint = Math.min(64 - cnt, cnt);
    return Math.min(paint, acc);
  }, Number.MAX_SAFE_INTEGER);
};

//! 정답 출력
console.log(answer());
