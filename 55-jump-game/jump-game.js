/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function (nums) {
    let maxReach = 0;

    for (let i = 0; i < nums.length; i++) {

        if (i > maxReach) return false;
        max = i + nums[i];
        maxReach = Math.max(maxReach, max);
        if (maxReach >= nums.length - 1) {
            return true;
        }
        else if (nums.length == 1 && nums[i] == 1) return true;
    }
};