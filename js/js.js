let estatura = prompt("Ingrese su estatura en centimetros: ");

if (estatura <= 150) {
    document.writeln("persona de baja estatura");}
else  {
    if (estatura >= 151 && estatura <= 170) {
    document.writeln("persona de estatura media");
    }
    if (estatura > 171) {
    document.writeln("persona de alta estatura");
    }
}

