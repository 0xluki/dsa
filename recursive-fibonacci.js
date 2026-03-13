// big-O = 2^n
const recursiveFibonnacci = function(n){
  if(n >= 2){
    return recursiveFibonnacci(n-1) + recursiveFibonnacci(n-2);
  }
  return n
}


console.log(recursiveFibonnacci(6));