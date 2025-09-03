let matematicas = parseInt(prompt("Ingrese la nota de matematicas: "));
let lenguaje = parseInt(prompt("Ingrese la nota de español: "));
let ingles = parseInt(prompt("Ingrese la nota de sociales: "));
let promedio = (matematicas + lenguaje + ingles) / 3;

if (promedio == 10 ) {
    document.writeln("Excelente");
}else {
    if (promedio >= 7 && promedio < 10) {
        document.writeln("bueno");
    }
    if (promedio < 7) {
        document.writeln("insuficiente");
    }
}