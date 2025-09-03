let valor = prompt ("ingrese el valor del escritorio: ")
let unidades = prompt("Ingrese el número de unidades: ");
let valorInicial = unidades * valor 
let valordescuento1 = valorInicial * 10 / 100
let valordescuento2 = valorInicial * 20 / 100
let valordescuento3 = valorInicial * 40 / 100
let descuento1 = valorInicial - valordescuento1
let descuento2 = valorInicial - valordescuento2
let descuento3 = valorInicial - valordescuento3

if (unidades < 5 ){
    document.writeln("con el descuento pasa de " ,valorInicial, " a " ,descuento1)
}else{
    if ( unidades >=5 && unidades < 10){
        document.writeln("con el descuento pasa de " ,valorInicial, " a " ,descuento2)
    }
    if ( unidades >= 10){
        document.writeln("con el descuento pasa de " ,valorInicial, " a " ,descuento3)
    }
}
