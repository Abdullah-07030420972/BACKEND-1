const ages = [15, 22, 17, 30, 18];

const adults = ages.filter(function(age) {
  return age >= 18;
});

console.log(adults);