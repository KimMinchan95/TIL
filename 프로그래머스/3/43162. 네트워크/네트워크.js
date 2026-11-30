function solution(n, computers) {
    var answer = 0;
    
    const visited = Array(n).fill(false);
    
    const dfs = (cur) => {      
        for (let i = 0; i < n; i++) {
            if (i === cur) continue;
            const next = computers[cur][i];
            if (next === 0 || visited[i]) continue;
            visited[i] = true;
            dfs(i);
        }
    }
    for (let i = 0; i < n; i++) {
        if (visited[i] === true) continue;
        answer++;
        visited[i] = true;
        dfs(i);
    }
    
    return answer;
}