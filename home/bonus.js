var findKthPositive = function (arr, k) {
    let missingNumbers = [];

    for (let i = 1; i <= arr[arr.length - 1] + k; i++) {


        if (!arr.includes(i)) {
            missingNumbers.push(i);
        }


        if (missingNumbers.length === k) {
            return i;
        }
    }
};
// case 1
const arr = [2, 3, 4, 7, 11];
const k = 5;
// case 2 
/*const arr = [1, 2, 3, 4];
const k = 2;*/
const result = findKthPositive(arr, k);

console.log('The kth missing positive number is:', result);