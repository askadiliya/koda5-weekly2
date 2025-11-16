export function printSegitiga(num) {
  let result = "";
  let row = "";

  for (let i = 1; i <= num; i++) {
    row += i + " ";
    result += row + "\n";
  }

  return result;
}
