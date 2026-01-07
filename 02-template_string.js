 const nombre = 'Mario';
 const apellido = 'Calderon';


//primera manera para concatenar
 //const nombreCompleto = nombre + '' + apellido;
 //segunda manera
 const nombreCompleto=`${nombre} ${apellido} `;


 console.log(nombreCompleto);


 function getSaludo(nombre){
    return 'Hola' + nombre;

 }
 console.log(`este es un texto: ${getSaludo(nombre)}`);