//menghitung luas segitiga//
let alas = 10
let tinggi = 15
let luassegitiga = (alas * tinggi) / 2
//let luassegitiga = alas * tinggi / 0.5

console.log("luas segitiga adalah :", luassegitiga)

// mencari nilai terbesar dari 3 buah bilangan //
let a = 7
let b = 10
let c = 6

if (a > b && a > c) {
    console.log("cetak a")
}   else if (b > a && b > c) {
    console.log("cetak b")
}   else if (c > a && c > b) {
    console.log("cetak c")
}   else {
    console.log("error")
}
