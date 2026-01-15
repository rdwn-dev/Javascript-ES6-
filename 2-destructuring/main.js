const user = {
  nama: "Budi",
  umur: 25,
  posisi: "Web Developer",
};

// Tanpa Destructuring
const namaUser = user.nama;
const umurUser = user.umur;

console.log(namaUser, umurUser);

// Dengan destructuring
const { nama, umur, posisi } = user;
console.log(nama, umur, posisi);
