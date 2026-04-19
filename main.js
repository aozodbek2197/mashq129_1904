// 1-mashq
Function.prototype.myCall = function(context = window, ...args) {
  const symbol = Symbol();
  context[symbol] = this;
  const result = context[symbol](...args);
  delete context[symbol];
  return result;
};
// 2-mashq
function rateLimiter(fn, limit, interval) {
  let calls = 0;
  let start = Date.now();
  return function(...args) {
    if (Date.now() - start > interval) {
      calls = 0;
      start = Date.now();
    }
    if (calls < limit) {
      calls++;
      return fn(...args);
    }
    console.log('Rate limit exceeded');
  };
}
