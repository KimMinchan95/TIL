const cd = (word1, word2) => {
    let diff = word1.length;
    for (let i = 0; i < word1.length; i++) {
        if (word1[i] === word2[i]) diff--;
    }
    return diff;
}
    
function solution(begin, target, words) {
    if (!words.includes(target)) return 0;
    
    const visited = Array(words.length).fill(false);
    const queue = [[begin, 0]]
    let head = 0;
    
    while(head < queue.length ) {
        const [w, c] = queue[head++];
        if (w === target) return c;
        
        for (let i = 0; i < words.length; i++) {
            if (visited[i]) continue;
            if (cd(w, words[i]) !== 1) continue;
            queue.push([words[i], c + 1]);
            visited[i] = true;
        }
    }
    

    return 0;
}