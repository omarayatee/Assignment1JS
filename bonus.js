//Part3: Bonus
const createCounter = function (params) {
  let currentValue = params;
  return [increment(params), decrement(params), reset(params)];
};
const increment = (currentValue) => (currentValue += 1);
const decrement = (currentValue) => (currentValue -= 1);
const reset = (params) => (currentValue = params);

console.log(createCounter(15));