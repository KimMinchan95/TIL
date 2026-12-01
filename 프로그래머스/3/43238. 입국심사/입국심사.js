function solution(n, times) {
    var answer = 0;
    
    const fn = (total) => {
        const canList = times.map(t => Math.floor(total / t));
        return canList.reduce((acc, cur) => acc + cur, 0);
    }
    
    let [left, right] = [1, Math.min(...times) * n];
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        const canDo = fn(mid);
        
        
        if (canDo < n) {
            left = mid + 1;
        } else {
            right = mid - 1;
            answer = mid;
        }
    }
    
    return answer;
}