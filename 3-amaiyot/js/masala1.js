// 1-masala. juftRaqamlarSoni(n)
function juftRaqamlarSoni(n) {
    let sonSatr = String(n);
    let sanog = 0;
    for (let i = 0; i < sonSatr.length; i++) {
        let raqam = Number(sonSatr[i]);
        if (raqam % 2 === 0) {
            sanog++;
        }
    }
    return sanog;
}

// Tekshiruvlar
console.log(juftRaqamlarSoni(248135)); // kutilgan: 3
console.log(juftRaqamlarSoni(13579));  // kutilgan: 0
console.log(juftRaqamlarSoni(2046));   // kutilgan: 4 (o'z misolim)
console.log(juftRaqamlarSoni(0));      // kutilgan: 1 (chegaraviy holat)