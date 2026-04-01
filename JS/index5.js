const numbers = [5, 12, 8, 20, 3];

const greaterThanTen = numbers.filter(function(num) {
  return num > 10;
});

console.log(greaterThanTen);