var sum_to_n_a = function(n) {
    // check validation
    if (typeof n !== 'number'){
        return "Not a number";
    }

    //123

    if (n <= 1){
        return n;
    }
    let sum = 0;
    for (let i = 1; i <= n; i++){
        sum += i;
    }
    return sum;
};

var sum_to_n_b = function(n) {
    // check validation
    if (typeof n !== 'number'){
        return "Not a number";
    }

    if (n <= 1){
        return n;
    }

    let sum = 0;
    let i = 1;

    while (i <= n){
        sum += i;
        i++;
    }

    return sum;
};

var sum_to_n_c = function(n) {
    // check validation
    if (typeof n !== 'number'){
        return "Not a number";
    }
    
    if (n <= 1){
        return n;
    }

    let numberOfPairs = n/2;
    return (n + 1)*numberOfPairs;
};


console.log("method a:", sum_to_n_a(5));
console.log("method b:", sum_to_n_b(5));
console.log("method c:", sum_to_n_c(5));