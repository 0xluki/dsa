//big-O = o(n^2)

const bubbleSort = function(arr){
  let swap = true;
  while(swap){
    swap = false;
    for(let i = 0; i < arr.length; i++){
      if (arr[i] > arr[i + 1]){
        [arr[i], arr[i + 1] ]= [arr[i + 1], arr[i]];
        swap = true;
      }
    }
  }
  return arr;
}

console.log(bubbleSort([9,6,1,10,3,2,-5,4,7,8]));