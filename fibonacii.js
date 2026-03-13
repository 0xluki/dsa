const fibonacci = function(n){
 let arr = [0, 1];
   if (n<=2){
    return arr;
  }
   else{
 for(let i = 2; i < n; i++){
    sum = arr[i-1] + arr[i-2]
    arr.push(sum)
  }
  return arr;
 }
}
console.log(fibonacci(2));