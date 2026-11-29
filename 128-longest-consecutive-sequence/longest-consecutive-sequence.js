/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    let count=0;
    let longest=0
    let set=new Set(nums);
    for(let num of set){
        if(!set.has(num-1)){
            count=1;
            current=num;
        }
        while(set.has(current+1)){
            count++;
            current++;
        }
        longest=Math.max(longest,count);

    }

    return longest;
};