import { buatRentang } from "./buatRentang.js";
import { fetchData } from "./fetcData.js";  // <-- ini yang benar
import { getDataFromServer } from "./getData.js";
import { printSegitiga } from "./printTriangle.js";
import { processNumbers } from "./prosesNumber.js";


const func = {
  printSegitiga,
  buatRentang,
  processNumbers,
  fetchData,
  getDataFromServer,
};

export default func;
