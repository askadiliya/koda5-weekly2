// Fungsi simulasi mengambil data dari server
export const getDataFromServer = (status, callback) => {
  if (status) {
    setTimeout(() => {
      const products = ["Product 1", "Product 2", "Product 3"];
      // callback(data, error)
      callback(products, null);
    }, 3000);
  } else {
    const err = new Error("Failed to fetch data");
    callback(null, err);
  }
};

// Callback processData
// Menangani data & error dengan try-catch
const processData = (data, err) => {
  try {
    if (err) {
      // Jika terjadi error, lempar untuk ditangkap catch
      throw err;
    }
    // Jika sukses → tampilkan data
    console.log("Data dari server:", data);
  } catch (error) {
    // Menangani error
    console.log("Terjadi kesalahan:", error.message);
  }
};

// Panggil getDataFromServer
getDataFromServer(true, processData);
