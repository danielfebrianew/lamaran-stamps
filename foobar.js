let num = [];
let output = "";

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i < n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}

for (let i = 100; i > 0; i--) {
    if (!isPrime(i)) num.push(i);
}

for (let i = 0; i < num.length; i++) {
    if((i % 3 === 0) && (i % 5 === 0)) {
        output += "FooBar, ";
    } else if(i % 3 === 0) {
        output += "Foo, ";
    } else if(i % 5 === 0) {
        output += "Bar, ";
    } else {
        output += num[i] += ", ";
    }
}

console.log(output);