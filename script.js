let cislo1 = Number(prompt("Zadejte první číslo"));
let cislo2 = Number(prompt("Zadejte druhé číslo"));
let operace = prompt("Zadejte +, -, * nebo /");
if (operace == "+") {
   console.log(cislo1 + cislo2);
}
if (operace == "-") {
   console.log(cislo1 - cislo2);
}
if (operace == "*") {
   console.log(cislo1 * cislo2);
}
if (operace == "/") {
   console.log(cislo1 / cislo2);
}
if (vysledek >= 0 && vysledek <= 50) {
   console.log(vysledek);
} else {
   console.log("Číslo není od 0 do 50");}