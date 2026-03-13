const factorial = function(n){
  let fact = 1;
  if (n == 0){
    return 1;
  }
  for (let i = n; i > 0; i-- ){
    fact *= i;
  }
  return fact;
}

console.log(factorial(0));