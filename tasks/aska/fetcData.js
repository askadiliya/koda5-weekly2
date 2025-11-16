// Fungsi fetchData mengembalikan Promise
// Jika status = true → resolve dalam 3 detik
// Jika status = false → reject langsung

export const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil diambil");
      }, 3000);
    } else {
      reject("Gagal mengambil data");
    }
  });
};

// ----------------------------
// 1. Handling dengan THEN - CATCH
// ----------------------------
// then digunakan untuk mengambil hasil sukses (resolve)
// catch digunakan untuk menangani error (reject)

fetchData(true)
  .then((result) => {
    console.log("THEN-CATCH:", result);
  })
  .catch((error) => {
    console.log("THEN-CATCH ERROR:", error);
  });

// ----------------------------
// 2. Handling dengan ASYNC - AWAIT
// ----------------------------
// async menjadikan fungsi bisa menggunakan await
// await menunggu Promise selesai (resolve/reject)
// try menangkap hasil sukses
// catch menangkap error dari reject

async function getData(status) {
  try {
    const result = await fetchData(status); 
    console.log("ASYNC-AWAIT:", result);
  } catch (error) {
    console.log("ASYNC-AWAIT ERROR:", error);
  }
}

// Panggil fungsi async
getData(true);
