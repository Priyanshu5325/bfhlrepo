// Helper function to generate Fibonacci series
function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  
  const fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib;
}

// Helper function to check if a number is prime
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

// Helper function to find LCM
function findLCM(arr) {
  if (arr.length === 0) return 0;
  if (arr.some(n => n === 0)) return 0;

  const gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };

  let lcm = Math.abs(arr[0]);
  for (let i = 1; i < arr.length; i++) {
    const current = Math.abs(arr[i]);
    lcm = (lcm * current) / gcd(lcm, current);
  }
  return lcm;
}


// Helper function to find HCF (GCD)
function findHCF(arr) {
  if (arr.length === 0) return 0;
  if (arr.length === 1) return Math.abs(arr[0]);
  
  const gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  };
  
  let hcf = Math.abs(arr[0]);
  for (let i = 1; i < arr.length; i++) {
    hcf = gcd(hcf, Math.abs(arr[i]));
  }
  return hcf;
}

module.exports = {
  generateFibonacci,
  isPrime,
  findLCM,
  findHCF
};
