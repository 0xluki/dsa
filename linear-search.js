//big-O = 0(n)
const linearSearch = function(n, arr){
for(let i = 0; i <= arr.length;  i++){
 if (arr[i] === n){
  return i;
 }
}
return -1;
}

console.log(linearSearch(5, [9,3,5,7,8,10]));