export function processNumbers(arr) {
  let hasil = 1;
  let adaGanjil = false;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      hasil *= arr[i];
      adaGanjil = true;
    }
  }

  return hasil;
}
