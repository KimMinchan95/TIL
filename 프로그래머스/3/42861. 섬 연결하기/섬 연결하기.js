function solution(n, costs) {
    costs.sort((a, b) => b[2] - a[2]);
    
    const maps = Array.from({ length: n }, () => Array(n).fill(0));
    costs.forEach(([s, e, c]) => {
        maps[s][e] = c;
        maps[e][s] = c;
    });
    
    const ok = (maps) => {
        const visited = Array(n).fill(false);
        const queue = [0];
        visited[0] = true;
        
        while (queue.length > 0) {
            const cur = queue.shift();
            for(let next = 0; next < n; next++) {
                if (maps[cur][next] > 0 && !visited[next]) {
                    visited[next] = true;
                    queue.push(next);
                }
            }
        }
        
        return visited.every(Boolean);
    }
    
    let edge = costs.length;
    for (let i = 0; i < costs.length; i++) {
        if (edge === n - 1) break;
        const [s, e, c] = costs[i];
        maps[s][e] = 0;
        maps[e][s] = 0;
        
        if (ok(maps)) {
            edge--;
            continue;
        }
        maps[s][e] = c;
        maps[e][s] = c;
    }
    
    return maps.reduce((acc, cur) => acc + cur.reduce((acc, cur) => acc + cur, 0), 0) / 2;
}