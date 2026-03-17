function formatearNombre(nombre){
    if(!nombre) return "";
    return nombre[0].toUpperCase() + nombre.slice(1).toLowerCase();
}

function contarLetras(texto){
    let contador = 0;
    for(let i=0;i<texto.length;i++){
        if(texto[i] !== " "){
            contador++;
        }
    }
    return contador;
}

function maximo(a,b,c){
    let mayor = a;
    if(b > mayor) mayor = b;
    if(c > mayor) mayor = c;
    return mayor;
}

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

function sumarArray(numeros){
    let suma = 0;
    for(let i=0;i<numeros.length;i++){
        suma += numeros[i];
    }
    return suma;
}

function mayorNumero(numeros){
    let mayor = numeros[0];

    for(let i=1;i<numeros.length;i++){
        if(numeros[i] > mayor){
            mayor = numeros[i];
        }
    }

    return mayor;
}

function obtenerPares(numeros){
    let pares = [];
    for(let i=0;i<numeros.length;i++){
        if(numeros[i] % 2 === 0){
            pares.push(numeros[i]);
        }
    }
    return pares;
}

function descripcionUsuario(usuario){
    return `${usuario.nombre} tiene ${usuario.edad} años`;
}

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

function nombresUsuarios(usuarios){
    return usuarios.map(u => u.nombre);
}

function filtrarMayores(usuarios){
    return usuarios.filter(u => u.edad >= 18);
}

function sumaEdades(usuarios){
    return usuarios.reduce((acc, u) => acc + u.edad, 0);
}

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

function buscarProducto(productos,nombre){
    return productos.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
}

function productosCaros(productos){
    return productos.filter(p => p.precio > 50);
}

function promedio(numeros){
    if(numeros.length === 0) return 0;

    let suma = 0;
    for(let i=0;i<numeros.length;i++){
        suma += numeros[i];
    }
    return suma / numeros.length;
}

//dESAFÍO FINAL

const usuariosAPI = [
{id:1, nombre:"Ana", edad:20},
{id:2, nombre:"Juan", edad:15},
{id:3, nombre:"Pedro", edad:30}
];

function obtenerUsuarios(){
    return usuariosAPI;
}

function obtenerUsuarioPorId(id){
    return usuariosAPI.find(u => u.id === id);
}

function obtenerMayores(){
    return usuariosAPI.filter(u => u.edad >= 18);
}

function crearUsuario(nombre, edad){
    let nuevo = {
        id: usuariosAPI.length + 1,
        nombre,
        edad
    };
    usuariosAPI.push(nuevo);
}

function arr(texto){
return texto.split(",").map(n => Number(n));
}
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
r9.innerText = JSON.stringify(usuario);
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
r14.innerText = nombre + " " + precio;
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
        : "No encontrado";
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