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
  const [N, A, M, Q] = input;
  const nums = A.split(' ')
    .map(Number)
    .sort((a, b) => a - b);
  const q = Q.split(' ').map(Number);

  const find = (target) => {
    let [left, right] = [0, nums.length - 1];
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);

      if (nums[mid] === target) return 1;
      if (nums[mid] < target) {
        left = mid + 1;
        continue;
      }
      if (nums[mid] > target) {
        right = mid - 1;
        continue;
      }
    }
    return 0;
  };

  return q.map(find).join('\n');
};

//! 정답 출력
console.log(answer());
