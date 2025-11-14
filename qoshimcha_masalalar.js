// 1 - masala

// Create a function that takes a positive integer and returns the next bigger number that can be formed by rearranging its digits. For example:
//   12 ==> 21
//  513 ==> 531
// 2017 ==> 2071
// If the digits can't be rearranged to form a bigger number, return -1 (or nil in Swift, None in Rust):
//   9 ==> -1
// 111 ==> -1
// 531 ==> -1

// function nextBigger(n) {
//   //your code here
//   n = n.toString().split("");
//   for (let i = n.length - 1; i >= 0; i--) {
//     if (n[i] > n[i - 1]) {
//       let temp = n[i - 1];
//       n[i - 1] = n[i];
//       n[i] = temp;
//       let x = n.splice(i, n.length - 1).sort();
//       n = n.concat(x);
//       return Number(n.join(""));
//     }
//   }
//   return -1;
// }
// let n = nextBigger(2017);
// let n2 = nextBigger(12354);
// let n3 = nextBigger(127431);
// console.log(n3);
// console.log(n2);
// console.log(n);

// function nextBigger(n) {
//   let new_n = n.toString().split("").map(Number);
//   let i = new_n.length - 2;
//   while (i >= 0 && new_n[i] >= new_n[i + 1]) {
//     i--;
//   }
//   if (i < 0) {
//     return -1;
//   }
//   let j = new_n.length - 1

// while (new_n[j] <= new_n[i]) {
//     j--
// }
// [new_n[i], new_n[j]] = [new_n[j], new_n[i]]
// let x = new_n.splice(i+1).reverse()
// new_n = new_n.concat(x).join("")
// return +new_n
// }
// console.log(nextBigger(2017));
// console.log(nextBigger(12354));
// console.log(nextBigger(12));
// console.log(nextBigger(0));
// console.log(nextBigger(111));

// 2 - masala

// Greed is a dice game played with five six-sided dice. Your mission, should you choose to accept it, is to score a throw according to these rules. You will always be given an array with five six-sided dice values.

//  Three 1's => 1000 points
//  Three 6's =>  600 points
//  Three 5's =>  500 points
//  Three 4's =>  400 points
//  Three 3's =>  300 points
//  Three 2's =>  200 points
//  One   1   =>  100 points
//  One   5   =>   50 point
// Each of 5 dice can only be counted once in each roll. For example, a given "5" can only count as part of a triplet (contributing to the 500 points) or as a single 50 points, but not both in the same roll.

// Example scoring

//  Throw       Score
//  ---------   ------------------
//  5 1 3 4 1   250:  50 (for the 5) + 2 * 100 (for the 1s)
//  1 1 1 3 1   1100: 1000 (for three 1s) + 100 (for the other 1)
//  2 4 4 5 4   450:  400 (for three 4s) + 50 (for the 5)
// Note: your solution must not modify the input array.

// function score(dice) {
//   // Fill me in!
//   let points = 0;
//   let obj = {};
//   for (const el of dice) {
//     obj[el] ? obj[el]++ : (obj[el] = 1);
//   }
//   for (const key in obj) {
//     let num = Number(key);
//     let count = obj[key];
//     if (count >= 3) {
//       if (num === 1) {
//         points += 1000;
//       } else {
//         points += num * 100;
//       }
//       count -= 3;
//     }
//     if (num === 1) points += count * 100;
//     if (num === 5) points += count * 50;
//   }
//   return points;
// }
// console.log(score([2, 3, 4, 6, 2]));
// console.log(score([4, 4, 4, 3, 3]));
// console.log(score([2, 4, 4, 5, 4]));
// console.log(score([1, 3, 1, 1, 1]));

// 3  - masala

