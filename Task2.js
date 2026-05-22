//Task-2 let cumle = "Bu gun hava cox gozeldir" string-i verilib.
// Dövr vasitəsilə içindəki bütün boşluqları silərək tamamilə bitişik yeni bir string ("Bugunhavacoxgozeldir") yaradın.
let string = "Bu gun hava cox gozeldir";
let newstring = "";

for (let i = 0; i < string.length; i++) {
  if (string[i] !== " ") {
    newstring += string[i];
  }
}

console.log(newstring);
