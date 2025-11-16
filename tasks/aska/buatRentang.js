export function buatRentang(mulai, selesai) {
  if (typeof mulai !== "number" || typeof selesai !== "number") {
    throw new Error("Parameter harus berupa angka");
  }

  if (mulai > selesai) {
    throw new Error("Nilai mulai tidak boleh lebih besar dari nilai selesai");
  }

  let hasil = "";

  for (let i = mulai; i <= selesai; i++) {
    hasil += i;

    if (i < selesai) {
      hasil += ", ";
    }
  }

  return hasil;
}
