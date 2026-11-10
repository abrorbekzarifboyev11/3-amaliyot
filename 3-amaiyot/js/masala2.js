// 2-masala. satrQisqartir(s, n)
function satrQisqartir(s, n) {
    if (s.length > n) {
        return s.slice(0, n) + "...";
    }
    return s;
}

// Tekshiruvlar
console.log(satrQisqartir("JavaScript dasturlash tili", 10)); // kutilgan: "JavaScript..."
console.log(satrQisqartir("CSS", 10));                       // kutilgan: "CSS"
console.log(satrQisqartir("Web dasturlash", 3));              // kutilgan: "Web..." (o'z misolim)
console.log(satrQisqartir("", 5));                            // kutilgan: "" (chegaraviy holat)