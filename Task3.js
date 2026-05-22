// Task 3: Verilmiş ədədin (məsələn, 17) "sadə ədəd" (yalnız 1-ə və özünə qalıqsız bölünən) olub-olmadığını tapın.
let eded = prompt("eded daxil edin : ");
let sadedir = true;

for (let i = 2; i < eded; i++) {
  if (eded % i === 0) {
    sadedir = false;
  }
}

if (eded == 1 || eded == 0) {
  console.log("ne sadedir ne murekkeb");
} else if (sadedir) {
  console.log("sadedir");
} else {
  console.log("murekkebdir");
}
