let estatura = prompt("Ingrese su estatura en centimetros: ");
let velocidad = prompt("Ingrese su velocidad en m/s: ");
let edad = prompt("Ingrese su edad: ");

if (estatura > 170 && velocidad >= 100 && edad >= 18) {
    document.writeln("Pasara al equipo profesional de mayores");
} else {
    if (estatura > 170 && velocidad >= 100 && edad < 18) {
        document.writeln("pasara a las divisiones menores");
    }
    if (estatura <= 170) {
        document.writeln("no pasara a ningun equipo");
    }
    if (velocidad < 100) {
        document.writeln("no pasara a ningun equipo");
    }
}
