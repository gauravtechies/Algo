// function powerOftwo(n){
//   let multiplication=0;
//   for(let i=0;n>=multiplication;i++){
//     console.log(i)
//    multiplication=Math.pow(2,i);
//    if(multiplication==n){
//     return true;
//    }
//    if(multiplication>n){
//       return false
//    }

//   }
// }
// console.log(powerOftwo(2))
// 0=8%2
// 4=8/2

// 0=4%2
// 2=4/2``

// 0=2%2
// 1=2/2 // true

// 1=5%2 //false
// 2.5=5/2

// 0=6%2
// 3=6/2

// 1=3%2 //false
// 1=3/2
// function ispowerOf2(n) {
//   let quotient = n;
//   let remainder = 0;
//   if(n<1){
//     return false
//   }
//   for (let count=0;remainder== 0;count++ ) {
   
//     remainder = quotient % 2;
//     quotient = quotient / 2;
    
//     if (remainder != 0  ) {
//        console.log(remainder);
//       return false;
//     }
//    if(quotient==1 && remainder==0){
//     return true
//    }
//   }
//   return false;
// }
// console.log('ds');
// console.log(ispowerOf2(5));

function isPowerOfTwo(n) {
    if(n<1){
        return false
    }
    while(n>1){
        if(n%2!=0){
            return false
        }
            n=n/2
        

    }
    return true
}
console.log(isPowerOfTwo(3)); // false
console.log(isPowerOfTwo(18)); // false 
