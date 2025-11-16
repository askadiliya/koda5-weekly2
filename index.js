/**
 * Task Fakhri
 */

import fakhri from "./tasks/fakhri/index.js";

console.log("===========================================");
// Use IIFE here
(function taskFakhri() {
  // Convert Celcius to Fahrenheit
  // Success
  try {
    const fahrenheit = fakhri.celciusToFahrenheit(10);
    console.log(fahrenheit);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    const fahrenheit = fakhri.celciusToFahrenheit("10", 30);
    console.log(fahrenheit);
  } catch (error) {
    console.log(error.message);
  }
  // Counting Changes Nominal
  // Success
  try {
    const changes = fakhri.cashier(250_000, 375_000);
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
  // Failed
  try {
    const changes = fakhri.cashier("250_000", "375_000");
    console.log(changes);
  } catch (error) {
    console.log(error.message);
  }
})();
console.log("===========================================");

/**
 * Aska Diliyan Perkasa
 */

import aska from "./tasks/aska/index.js";
console.log("====================================");

(function tasksAska() {
  try {
    const segitiga = aska.printSegitiga;
    console.log(segitiga);
  } catch (error) {
    console.log(error.message);
  }

  try {
    const rentang = buatRentang(1, 5);
    console.log(rentang);
  } catch (error) {
    console.log(error.message);
  }

  try {
    const angka = [2, 4, 6, 7, 9];
    const hasil = processNumbers(angka);
    console.log(hasil);
  } catch (error) {
    console.log(error.message);
  }

 try {
  fetchData(true);
  // const result =  fetchData(true);
  // console.log("TRY-CATCH SUCCESS:", result);
} catch (error) {
  console.log("TRY-CATCH ERROR:", error);
}

  // SUCCESS
  try {
    getDataFromServer(true, processData);
  } catch (error) {
    console.log("ERROR saat memanggil fungsi:", error.message);
  }

  // FAILED
  try {
    getDataFromServer(false, processData);
  } catch (error) {
    console.log("ERROR saat memanggil fungsi:", error.message);
  }
});
