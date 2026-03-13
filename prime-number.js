const isPrime = function(n){
  let sqrt = Math.sqrt(n);
  if (n === 1){
    return false;
  }
  for (let i = 2; i <= sqrt; i++){
    if (n % i == 0){
      return false;
    }
  }
  return true;
}
console.log(isPrime(10));