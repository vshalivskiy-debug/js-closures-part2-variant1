// ===== базова memoize =====
function memoize(fn) {
    const cache = {};

    return function(n) {
        if (cache[n]) return cache[n];

        const result = fn(n);
        cache[n] = result;
        return result;
    };
}

// ===== memoize з TTL =====
function memoizeExpiring(fn, ttl = 5000) {
    const cache = {};

    return function(n) {
        const now = Date.now();

        if (cache[n] && now - cache[n].time < ttl) {
            return cache[n].value;
        }

        const result = fn(n);
        cache[n] = { value: result, time: now };
        return result;
    };
}

// ===== fibonacci =====
function fib(n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

const fastFib = memoize(fib);
const fastFibTTL = memoizeExpiring(fib, 3000);

// ===== run =====
function run() {
    const out = document.getElementById("out");

    console.time("Normal fib");
    fib(35);
    console.timeEnd("Normal fib");

    console.time("Memo fib");
    fastFib(35);
    console.timeEnd("Memo fib");

    console.time("Memo TTL fib");
    fastFibTTL(35);
    console.timeEnd("Memo TTL fib");

    out.textContent =
        "Fibonacci обчислено.\n" +
        "Дивись Console для швидкості.";
}