// 5-masala. yangiKitoblar(kitoblar, yil)
function yangiKitoblar(kitoblar, yil) {
    return kitoblar
        .filter(kitob => kitob.yil >= yil)
        .sort((a, b) => a.yil - b.yil)
        .map(kitob => kitob.nomi);
}

// Tekshiruvlar
let kutubxona = [
    { nomi: "Clean Code", yil: 2008 },
    { nomi: "Eloquent JavaScript", yil: 2024 },
    { nomi: "Pro Git", yil: 2014 },
    { nomi: "Refactoring", yil: 1999 }
];

console.log(yangiKitoblar(kutubxona, 2005)); 
// kutilgan: ["Clean Code", "Pro Git", "Eloquent JavaScript"]

console.log(yangiKitoblar(kutubxona, 2025)); 
// kutilgan: [] (o'z misolim)

console.log(yangiKitoblar(kutubxona, 1999)); 
// kutilgan: ["Refactoring", "Clean Code", "Pro Git", "Eloquent JavaScript"] (chegaraviy holat)