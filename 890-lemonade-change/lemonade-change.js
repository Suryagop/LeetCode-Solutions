/**
 * @param {number[]} bills
 * @return {boolean}
 */
var lemonadeChange = function (bills) {
    let five = 0, ten = 0;
    isCorrect = true;

    for (let i = 0; i < bills.length; i++) {
        if (bills[i] == 5) five++;
        if (bills[i] == 10) ten++;
        if (bills[i] == 10) {
            five--;
            if (five < 0) isCorrect = false;
        }
        else if (bills[i] == 20) {
            if (ten == 0) five = five - 3;
            else {
                ten--;
                five--;
            }

            if (ten < 0 || five < 0) isCorrect = false;
        }
    }

    return isCorrect;

};