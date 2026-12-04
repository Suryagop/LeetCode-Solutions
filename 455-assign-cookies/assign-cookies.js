/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function(g, s) {
    g.sort((a,b)=>a-b);
    s.sort((a,b)=>a-b);
    let count=0;
    for(let i=0;i<g.length;i++){
        for(let j=0;j<s.length;j++){
            if(g[i]<=s[j]){
                count++;
                s.splice(j,1);
                break;
            }
        }
    }
    return count;
};