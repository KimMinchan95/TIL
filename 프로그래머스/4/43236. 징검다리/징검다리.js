function solution(distance, rocks, n) {
    var answer = 0;
    
    rocks.sort((a, b) => a - b);
    
    let [left, right] = [1, distance];
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        let cnt = 0;
        let prev = 0;
        for (let i = 0; i < rocks.length; i++) {
            const rock = rocks[i];
            if (rock - prev < mid) {
                cnt++;
            } else {
                prev = rock;
            }
        }
        if (distance - prev < mid) {
            cnt++;
        }
        
        if (cnt <= n) {
            left = mid + 1;
            answer = mid;
        } else {
            right = mid - 1;
        }
    }
    
    return answer;
}