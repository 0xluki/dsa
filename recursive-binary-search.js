//big-O = o(logn)
const recursiveBinarySearch = function(n, arr, lptr = 0, rptr = arr.length - 1){
  let rightPtr = rptr;
  let leftPtr = lptr;
  let mid = Math.floor((rightPtr + leftPtr) / 2);
  if (leftPtr > rightPtr){
    return -1;
  }
  if (n === arr[mid]){
    return mid
  }
  else if(n > arr[mid]){
    return recursiveBinarySearch(n, arr, mid + 1, rightPtr);
  }
  else if(n < arr[mid]){
    return recursiveBinarySearch(n, arr, leftPtr, mid - 1);
  }
  
}


console.log(recursiveBinarySearch(33, [3, 5, 7, 9, 11, 13, 14, 20]));