//big-O = o(logn)
const binarySearch = function(n, arr){
  let rightPtr = arr.length - 1;
  let leftPtr = 0;
  while(leftPtr <= rightPtr){
    let mid = Math.floor((rightPtr + leftPtr / 2));
  if (n === arr[mid]){
    return mid;
  }
  else if(n > arr[mid]){
    leftPtr = mid + 1; 
  }
  else{
    rightPtr = mid - 1;
  }
}
return -1
}

console.log(binarySearch(14, [3, 5, 7, 9, 11, 13, 14, 20]));
