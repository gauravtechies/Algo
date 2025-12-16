function searchFortarget0(arr,target){
     let leftIndex = 0;
    let rightindex = arr.length - 1
   
    while(leftIndex<=rightindex){
         let middleindex = Math.floor((leftIndex + rightindex) / 2)
         if(target==arr[middleindex])
         {
            return middleindex
         }
         
        if(target<rightindex){
            rightindex=middleindex-1;
    
        }else{
            leftIndex=middleindex+1;
        }
    }
    return -1
}
function searchFortarget(arr, target,leftIndex,rightIndex=arr.length - 1) {
    let middleindex = Math.floor((leftIndex + rightIndex) / 2)
    console.log(leftIndex,middleindex,rightIndex,'indexes')
    if(target==arr[middleindex]){
        return middleindex 
    }
    if (target > arr[middleindex]) {
        leftIndex = middleindex+1
       return searchFortarget(arr, target,leftIndex,rightIndex)
       
       
       
    } else {
        rightIndex = middleindex-1
        return searchFortarget(arr, target,leftIndex,rightIndex)

       
    }
     
}

console.log(searchFortarget([1, 2, 3, 4, 5, 6, 7, 8, 9], 4,0))