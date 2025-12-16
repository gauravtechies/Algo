function fibf(n){
  let fiba = [0,1]
  for(i=2;i<n;i++){
    fiba[i]=fiba[i-1]+fiba[i-2];
  }
  return fiba
}
console.log(fibf(9))
console.log(fibf(10))
// 0,1 =1
// 0,1,1