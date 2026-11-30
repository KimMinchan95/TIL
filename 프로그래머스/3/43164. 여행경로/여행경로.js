function solution(tickets) {
    tickets.sort((a, b) => a[0] === b[0] ? a[1].localeCompare(b[1]) : a[0].localeCompare(b[0]));

    const visited = Array(tickets.length).fill(false);
    const path = ["ICN"];
    
    let answer = null;
    const dfs = (cur, c) => {
        if (answer) return;
        
        if (c === tickets.length) {
            answer = [...path];
            return;
        }
        
        for (let i = 0; i < tickets.length; i++) {
            if (visited[i]) continue;
            const [s, e] = tickets[i];
            if (s !== cur) continue;
            
            visited[i] = true;
            path.push(e);
            
            dfs(e, c + 1);
            
            path.pop();
            visited[i] = false;
        }
    }
    
    dfs("ICN", 0);
    
    return answer;
}