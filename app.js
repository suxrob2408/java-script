let a = 12, b = 45, c = 8, d = 33;
let max = Math.max(a, b, c, d);
console.log("Eng katta son:", max);
 
let x = 5, y = 9, z = 2;
let min = Math.min(x, y, z);
console.log("Eng kichik son:", min);

let m = 20, n = 35;
let diff = Math.abs(m - n);
console.log("Kattasidan kichigini ayirish:", diff);

let p = 14, q = 7, r = 20;
let nums = [p, q, r].sort((a, b) => a - b);
console.log("O‘rtacha son:", nums[1]);

let s1 = 25, s2 = 10, s3 = 18;
let arr = [s1, s2, s3].sort((a, b) => b - a); // kamayish tartibida
let farq = arr[0] - (arr[1] - arr[2]);
console.log("Eng kattasidan qolgan ikki son farqi:", farq);

let randomSon = Math.floor(Math.random() * 101); // 0 dan 100 gacha
console.log("Random son:", randomSon);

let n1 = 17, n2 = 5, n3 = 29, n4 = 11;
let numbers = [n1, n2, n3, n4].sort((a, b) => a - b); // o'sish tartibida
let kichikKattaYigindi = numbers[0] + numbers[3];
let ortadagiYigindi = numbers[1] + numbers[2];
let natija = Math.abs(kichikKattaYigindi - ortadagiYigindi);
console.log("Farq:", natija);
