// big-o = o(1)
const isPowerOf2BitWise = function(n){
  if (n < 1){
    return false
  }
  return ((n & (n-1)) === 0);
}

//big-O = o(logn)
const isPowerOf2 = function(n){
if (n < 1){
  return false;
}
while(n > 1){
  if(n % 2 !== 0){
    return false;
  }
  else{
    n /= 2;
  }
 
}
 return true;
}

console.log(isPowerOf2BitWise(1));
console.log(isPowerOf2BitWise(256));
console.log(isPowerOf2BitWise(5));