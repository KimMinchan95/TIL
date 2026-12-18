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
  const n = Number(input.shift());
  const half = n / 2;

  const board = Array.from({ length: n }, (_, i) =>
    input[i].split(' ').map(Number),
  );

  const powers = new Map();
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      if (i === j) continue;
      powers.set(`${i}+${j}`, board[i][j] + board[j][i]);
    }
  }

  const tempTeams = [];
  const team = (team1, last) => {
    if (team1.length === half) {
      tempTeams.push([...team1]);
      return;
    }

    for (let i = last; i < n; i++) {
      team1.push(i);

      team(team1, i + 1);
      team1.pop();
    }
  };
  team([], 0);

  const teams = tempTeams.map((team1) => {
    const team = [];
    team.push([...team1]);
    const team2 = [];
    for (let i = 0; i < n; i++) {
      if (team1.some((cur) => cur === i) === false) {
        team2.push(i);
      }
    }
    team.push(team2);
    return team;
  });

  const teamPower = (list) => {
    let sum = 0;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        sum += powers.get(`${list[i]}+${list[j]}`);
      }
    }
    return sum;
  };

  const powerAbs = teams.map(([team1, team2]) => {
    return Math.abs(teamPower(team1) - teamPower(team2));
  });
  return Math.min(...powerAbs);
};

//! 정답 출력
const sol = solve();
console.log(sol);
