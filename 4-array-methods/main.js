const produk = [
  { id: 1, nama: "Laptop", harga: 8000000 },
  { id: 2, nama: "Mouse", harga: 120000 },
  { id: 3, nama: "Keyboard", harga: 300000 },
];

// Menggunakan .map() untuk merender list
const listNama = produk.map((p) => p.nama);

// Menggunakan .filter() untuk mneyaring data
const produkMahal = produk.filter((p) => p.harga > 1000000);

console.log(listNama);
// Output: [ 'Laptop', 'Mouse', 'Keyboard' ]

console.log(produkMahal);
/** Output: [
  { id: 1, nama: 'Laptop', harga: 8000000 },  
  { id: 2, nama: 'Mouse', harga: 120000 },    
  { id: 3, nama: 'Keyboard', harga: 300000 }  
]
*/
