
function formatearNombre(nombre){
    if(!nombre) return ""; 
    return nombre[0].toUpperCase() + nombre.slice(1).toLowerCase();
}
//lo pasa todo a minuscula salvo la primera letra con el slice 

function contarLetras(texto){
    let contador = 0;
    for(let i=0;i<texto.length;i++){
        if(texto[i] !== " "){
            contador++;
        }
    }
    return contador;
}
// cuenta las letras de texto pero sin contar los espacios

function maximo(a,b,c){
    let mayor = a; 
    if(b > mayor) mayor = b;
    if(c > mayor) mayor = c;
    return mayor;
}
//compara y devuelve el mayor

function validarPassword(password){
    if(password.length < 8) return false;

    let tieneNumero = false;

    for(let i=0;i<password.length;i++){
        if(password[i] >= "0" && password[i] <= "9"){
            tieneNumero = true;
        }
    }

    return tieneNumero; 
}
//calcukla si tiene mas de 8, y si tiene chequea que haya numero

function sumarArray(numeros){
    let suma = 0;
    for(let i=0;i<numeros.length;i++){
        suma += numeros[i];
    }
    return suma;
}
//suma los numeros

function mayorNumero(numeros){
    let mayor = numeros[0]; 

    for(let i=1;i<numeros.length;i++){
        if(numeros[i] > mayor){
            mayor = numeros[i];
        }
    }

    return mayor;
}
//recorre la lista comparando los valores y solo queda el mayor

function obtenerPares(numeros){
    let pares = [];
    for(let i=0;i<numeros.length;i++){
        if(numeros[i] % 2 === 0){ 
            pares.push(numeros[i]);
        }
    }
    return pares;
}
//chequea si es divisible por 2 y lo pone en un array

function descripcionUsuario(usuario){
    return `${usuario.nombre} tiene ${usuario.edad} años`;
}
//concatena 

function activarUsuario(usuario){
    usuario.activo = true;
}


function precioTotal(productos){
    let total = 0;
    for(let i=0;i<productos.length;i++){
        total += productos[i].precio;
    }
    return total;
}
//crea una variable y va sumando el precio de todos los productos de la lista

function nombresUsuarios(usuarios){
    return usuarios.map(u => u.nombre);
}
//muestra un array pero solo elige los nombres

function filtrarMayores(usuarios){
    return usuarios.filter(u => u.edad >= 18);
}
//deja solo los mayores de 18

function sumaEdades(usuarios){
    return usuarios.reduce((acc, u) => acc + u.edad, 0);
}
//suma las edades 

const producto = {
    nombre:"Notebook",
    precio:1000
};

let {nombre, precio} = producto;
function copiarProducto(producto){
    return {
        ...producto, 
        stock: 5 
    };
}
//copia lo que tenia el producto y le agrega el stock

function buscarProducto(productos,nombre){
    return productos.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
}
//busca el producto y lo devuelve

function productosCaros(productos){
    return productos.filter(p => p.precio > 50);
}
//filtra los que valen mas de 50

function promedio(numeros){
    if(numeros.length === 0) return 0;

    let suma = 0;
    for(let i=0;i<numeros.length;i++){
        suma += numeros[i];
    }
    return suma / numeros.length;
}
// calcula el promedio 



const usuariosAPI = [
{id:1, nombre:"Ana", edad:20},
{id:2, nombre:"Juan", edad:15},
{id:3, nombre:"Pedro", edad:30}
];


function obtenerUsuarios(){
    return usuariosAPI;
}
//devuelve los usuarios

function obtenerUsuarioPorId(id){
    return usuariosAPI.find(u => u.id === id);
}
//busca en la lista de usuarios

function obtenerMayores(){
    return usuariosAPI.filter(u => u.edad >= 18);
}
//filtra los mayores

function crearUsuario(nombre, edad){
    let nuevo = {
        id: usuariosAPI.length + 1, 
        nombre,
        edad
    };
    usuariosAPI.push(nuevo);
}
//crea usuario y lo agrega a la lista

function arr(texto){
return texto.split(",").map(n => Number(n));
}
//convierte texto en array

function ej1(){
r1.innerText = formatearNombre(i1.value);
}

function ej2(){
r2.innerText = contarLetras(i2.value);
}

function ej3(){
r3.innerText = maximo(+i3a.value,+i3b.value,+i3c.value);
}

function ej4(){
r4.innerText = validarPassword(i4.value);
}

function ej5(){
r5.innerText = sumarArray(arr(i5.value));
}

function ej6(){
r6.innerText = mayorNumero(arr(i6.value));
}

function ej7(){
r7.innerText = obtenerPares(arr(i7.value));
}

const usuario = {nombre:"Ana", edad:20, activo:false};

function ej8(){
r8.innerText = descripcionUsuario(usuario);
}

function ej9(){
activarUsuario(usuario);
r9.innerText = JSON.stringify(usuario); // lo pasa a texto para mostrar
}

const productos = [
{nombre:"Mouse", precio:10},
{nombre:"Teclado", precio:25},
{nombre:"Monitor", precio:200}
];

function ej10(){
r10.innerText = precioTotal(productos);
}

const usuarios = [
{nombre:"Ana", edad:17},
{nombre:"Juan", edad:25},
{nombre:"Pedro", edad:30}
];

function ej11(){
r11.innerText = JSON.stringify(nombresUsuarios(usuarios));
}

function ej12(){
r12.innerText = JSON.stringify(filtrarMayores(usuarios));
}

function ej13(){
r13.innerText = sumaEdades(usuarios);
}

function ej14(){
r14.innerText = nombre + " " + precio; // muestra lo del destructuring
}

function ej15(){
r15.innerText = JSON.stringify(copiarProducto(producto));
}

function ej16(){
r16.innerText = JSON.stringify(buscarProducto(productos,i16.value));
}

function ej17(){
r17.innerText = JSON.stringify(productosCaros(productos));
}

function ej18(){
r18.innerText = promedio(arr(i18.value));
}

function ejF1(){
    rf1.innerText = JSON.stringify(obtenerUsuarios());
}

function ejF2(){
    let id = Number(fid.value);
    let user = obtenerUsuarioPorId(id);

    rf2.innerText = user 
        ? JSON.stringify(user) 
        : "No encontrado"; // si no existe muestra esto
}

function ejF3(){
    rf3.innerText = JSON.stringify(obtenerMayores());
}

function ejF4(){
    let n = fnombre.value;
    let e = Number(fedad.value);

    crearUsuario(n,e);

    rf4.innerText = JSON.stringify(obtenerUsuarios());
}