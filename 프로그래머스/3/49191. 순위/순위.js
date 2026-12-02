function solution(n, results) {
    const winGraph = Array.from({ length: n }, () => []);
    const loseGraph = Array.from({ length: n }, () => []);
    
    for (const r of results) {
        const [w, l] = [r[0] - 1, r[1] - 1];
        winGraph[w].push(l);
        loseGraph[l].push(w);
    }
    
    const fn = (start, graph) => {
        const visited = Array(n).fill(false);
        visited[start] = true;
        const queue = [start];
        let head = 0;
        let cnt = 0;
        
        while (head < queue.length) {
            const cur = queue[head++];
            for (const next of graph[cur]) {
                if (visited[next]) continue;
                visited[next] = true;
                queue.push(next);
                cnt++;
            }
        }
        return cnt;
    }
    
    let answer = 0;
    for (let i = 0; i < n; i++) {
        const wins = fn(i, winGraph);
        const loses = fn(i, loseGraph);
        if (wins + loses === n - 1) {
            answer++;
        }
    }
    
    return answer;
}