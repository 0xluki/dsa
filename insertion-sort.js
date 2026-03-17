const insertionSort = function(arr){
  for (let i = 1; i < arr.length; i++){
        const  toBeSorted = arr[i];
        let j = i - 1;
   while(j >= 0 && arr[j] > toBeSorted){
    arr[j + 1] = arr[j];
    j--
   }
   arr[j+1] = toBeSorted;
  }
  return arr;
}

console.log(insertionSort([9,6,1,10,3,2,-5,4,7,8]));