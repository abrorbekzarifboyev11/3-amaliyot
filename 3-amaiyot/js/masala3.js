// 3-masala. manfiylarniNolga(arr)
function manfiylarniNolga(arr) {
    let yangiMassiv = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            yangiMassiv.push(0);
        } else {
            yangiMassiv.push(arr[i]);
        }
    }
    return yangiMassiv;
}

// Tekshiruvlar
console.log(manfiylarniNolga([-2, 5, 7, 3])); // kutilgan: [0, 5, 7, 3]
console.log(manfiylarniNolga([0, 1]));           // kutilgan: [0, 1]
console.log(manfiylarniNolga([-5, -10, 0]));     // kutilgan: [0, 0, 0] (o'z misolim)
console.log(manfiylarniNolga([]));               // kutilgan: [] (chegaraviy holat)