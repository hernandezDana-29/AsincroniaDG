import express from 'express'; 

const server = express();
server.use(express.json());

server.use((req, res, next) => {
  console.log(`${new Date().toLocaleTimeString()} ${req.method} ${req.url}`);
  next();
});

const PORT = process.env.PORT || 3000;



function dividir(a, b, callback) {
setTimeout(() => {
if (b === 0) {
callback(new Error('No se puede dividir entre cero'), null);
 // sin este return, el código seguiría y llamaría dos veces al callback
}
callback(null, a / b);
}, 1000);
}
dividir(10, 2, (err, resultado) => {
if (err) {
console.log('Error:', err.message);
return;
}
console.log('Resultado:', resultado);
});


// datos.js — "base de datos" simulada, compartida por las tres versiones
const empleados = [
    { id: 1, nombre: 'Miguel' },
    { id: 2, nombre: 'Yenny' },
    { id: 3, nombre: 'MCamila' },
];

const salarios = [
    { id: 1, salario: 1000, idempleado: 1 },
    { id: 2, salario: 2000, idempleado: 2 },
];

const cargos = [
    { id: 1, nombre: 'Instructor', idempleado: 1 },
    { id: 2, nombre: 'Coordinadora', idempleado: 2 },
];


const mostrarInformacion = async (id) => {
    try {
        const empleado = await obtenerEmpleado(id);
        const cargo = await obtenerCargo(empleado);
        const salario = await obtenerSalario(empleado);

        console.log(`El empleado ${empleado.nombre}, ${cargo}, gana ${salario} dólares`);
    } catch (err) {
        console.log(err.message);
    }
};

mostrarInformacion(1); 
mostrarInformacion(2); 
mostrarInformacion(3); 

module.exports = { empleados, salarios, cargos };

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});