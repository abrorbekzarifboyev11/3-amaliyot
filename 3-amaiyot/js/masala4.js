// 4-masala. harflarniSarala(s)
function harflarniSarala(s) {
    return s.split("").sort().join("");
}

// Tekshiruvlar
console.log(harflarniSarala("css"));        // kutilgan: "css"
console.log(harflarniSarala("javascript")); // kutilgan: "aacijprstv"
console.log(harflarniSarala("uzbekistan")); // kutilgan: "abeiknstuz" (o'z misolim)
console.log(harflarniSarala("a"));          // kutilgan: "a" (chegaraviy holat)