function solution(n, edge) {
    const graph = Array.from({ length: n }, () => []);
    edge.forEach(ver => {
        const [s, e] = [ver[0] - 1, ver[1] - 1];
        graph[s].push(e);
        graph[e].push(s);
    });
    
    const visited = Array(n).fill(false);
    visited[0] = true;
    const queue = [[0, 0]];
    let head = 0;
    
    while (head < queue.length) {
        const [node, cnt] = queue[head++];
        
        for (let i = 0; i < graph[node].length; i++) {
            const next = graph[node][i]
            if (visited[next]) continue;
            queue.push([next, cnt + 1]);
            visited[next] = true;
        }
    }
    
    const max = queue[queue.length - 1][1];
    return queue.filter(([_, l]) => l === max).length;
}