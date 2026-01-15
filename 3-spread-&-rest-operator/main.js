const hobiLama = ["Coding", "Workout"];
const hobiBaru = [...hobiLama, "Lari"]; // Mengubah item baru tanpa merusak array lama

const profil = { nama: "Budi", status: "Aktif" };
const profilUpdate = { ...profil, status: "Tidak Aktif" }; // Mengubah status tapi tetap menyimpan nama

console.log(hobiBaru);
console.log(profilUpdate);
