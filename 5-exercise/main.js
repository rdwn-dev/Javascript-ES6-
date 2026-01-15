const karyawan = [
  { id: 1, nama: "Alice", umur: 24, skill: ["JS", "React"] },
  { id: 2, nama: "Bob", umur: 30, skill: ["PHP", "Laravel"] },
  { id: 3, nama: "Charlie", umur: 28, skill: ["Python"] },
];

// Destructuring: Mengambil data dari karyawan kedua
const { nama, skill } = karyawan[1];
console.log(`Nama: ${nama}, SKill: ${skill}`);

// Spread & Operator
const karyawanSkillUpdate = [...skill, "Next JS"];
console.log(karyawanSkillUpdate);

// Array method .filter(): Mengambil karyawan yang umurnya diatas 25
const karyawanSenior = karyawan.filter((k) => k.umur > 25);
console.log(karyawanSenior);

// Map: Menmbuat string sapaan untuk setiap karyawan
const sapaan = karyawan.map((k) => {
  return `Halo, saya ${k.nama}, umur saya ${k.umur} tahun.`;
});
console.log(sapaan);
