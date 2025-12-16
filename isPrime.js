function isPrimeNumber(n) {
  for (i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
    return true;
  }
  return false;
}
console.log(isPrimeNumber(1));
console.log(isPrimeNumber(5));
console.log(isPrimeNumber(4));
