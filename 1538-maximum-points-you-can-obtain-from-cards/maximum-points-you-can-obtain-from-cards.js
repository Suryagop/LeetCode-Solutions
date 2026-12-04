/**
 * @param {number[]} cardPoints
 * @param {number} k
 * @return {number}
 */
var maxScore = function (cardPoints, k) {
    let i = 0, j = 0, l = cardPoints.length - 1;
    let sum = 0, maxsum = 0;

    //Pass I
    while (j < cardPoints.length) {
        sum += cardPoints[j];
        if (j - i + 1 == k) {
            maxsum = sum;
            break;
        }
        j++;
    }
    sum = maxsum;
    while (l >= cardPoints.length - k) {
        sum = sum - cardPoints[j];
        sum = sum + cardPoints[l];

        maxsum = Math.max(maxsum, sum);
        j--;
        l--;
    }
    return maxsum;
};