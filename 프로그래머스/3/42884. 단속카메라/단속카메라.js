function solution(routes) {
    var answer = 0;
    
    let last = Number.NEGATIVE_INFINITY
    routes.sort((a, b) => a[1] - b[1]);
    
    for (let i = 0; i < routes.length; i++) {
        const [s, e] = routes[i];
        if (last < s) {
            answer++;
            last = e;
        }
    }
    return answer;
}