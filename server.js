
import express from 'express';

const server = express();
server.use(express.json());

server.use((req, res, next) => {
    console.log(`${new Date().toLocaleTimeString()} ${req.method} ${req.url}`);
    next();
});

const PORT = process.env.PORT || 3000;




// function dividir(a, b, callback) {
//     setTimeout(() => {
//         if (b === 0) {
//             callback(new Error('No se puede dividir entre cero'), null);
//             return;
//         }

//         callback(null, a / b);
//     }, 1000);
// }

// dividir(10, 2, (err, resultado) => {
//     if (err) {
//         console.log('Error:', err.message);
//         return;
//     }

//     console.log('Resultado:', resultado);
// });




// const empleados = [
//     { id: 1, nombre: 'Miguel' },
//     { id: 2, nombre: 'Yenny' },
//     { id: 3, nombre: 'MCamila' },
// ];

// const salarios = [
//     { id: 1, salario: 1000, idempleado: 1 },
//     { id: 2, salario: 2000, idempleado: 2 },
// ];

// const cargos = [
//     { id: 1, nombre: 'Instructor', idempleado: 1 },
//     { id: 2, nombre: 'Coordinadora', idempleado: 2 },
// ];




// const obtenerEmpleado = (id) => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const empleado = empleados.find(e => e.id === id);

//             if (!empleado) {
//                 reject(new Error(`El empleado con id ${id} no existe`));
//             } else {
//                 resolve(empleado);
//             }
//         }, 500);
//     });
// };




// const obtenerCargo = (empleado) => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             const registro = cargos.find(c => c.idempleado === empleado.id);

//             if (!registro) {
//                 resolve('Sin cargo');
//             } else {
//                 resolve(registro.nombre);
//             }
//         }, 500);
//     });
// };




// const obtenerSalario = (empleado) => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const registro = salarios.find(s => s.idempleado === empleado.id);

//             if (!registro) {
//                 reject(new Error(`El empleado ${empleado.nombre} no tiene salario`));
//             } else {
//                 resolve(registro.salario);
//             }
//         }, 500);
//     });
// };




// const mostrarInformacion = async (id) => {
//     try {
//         const empleado = await obtenerEmpleado(id);
//         const cargo = await obtenerCargo(empleado);
//         const salario = await obtenerSalario(empleado);

//         console.log(`El empleado ${empleado.nombre}, ${cargo}, gana ${salario} dólares`);

//     } catch (err) {
//         console.log(err.message);
//     }
// };

// mostrarInformacion(1);
// mostrarInformacion(2);
// mostrarInformacion(3);
// mostrarInformacion(4);


// function saludarDespuesDe(nombre, segundos, callback) {

//     if (segundos < 0) {
//         callback(new Error('Los segundos no pueden ser negativos'), null);
//         return;
//     }

//     setTimeout(() => {
//         callback(null, nombre);
//     }, segundos * 1000);
// }

// function mostrarSaludo(err, nombre) {

//     if (err) {
//         console.log('Error:', err.message);
//         return;
//     }

//     console.log(`¡Hola, ${nombre}! ¿Cómo estás?`);
// }

// saludarDespuesDe('Ana', 2, mostrarSaludo);

// console.log('Esto se imprime primero');


// function prepararPanqueques(callback) {
//     console.log('Preparando panqueques...');

//     setTimeout(() => {
//         callback('Panqueques listos para servir');
//     }, 3000);
// }

// function servirDesayuno(mensaje) {
//     console.log(mensaje);

//     prepararJugo(servirJugo);
// }

// function prepararJugo(callback) {
//     console.log('Preparando jugo de naranja...');

//     setTimeout(() => {
//         callback('Jugo de naranja listo para servir');
//     }, 1000);
// }

// function servirJugo(mensaje) {
//     console.log(mensaje);
// }

// prepararPanqueques(servirDesayuno);


// function descargarArchivo(nombre, callback) {
//     console.log(`Descargando ${nombre}...`);

//     setTimeout(() => {
//         if (Math.random() < 0.3) {
//             callback(new Error(`Falló la descarga de ${nombre}`), null);
//             return;
//         }

//         callback(null, nombre);
//     }, 4000);
// }


// function procesarArchivo(nombre, callback) {
//     console.log('Procesando archivo...');

//     setTimeout(() => {
//         callback(null, 'Archivo procesado');
//     }, 2000);
// }


// function enviarCorreo(callback) {
//     setTimeout(() => {
//         callback(null, 'Correo de confirmación enviado');
//     }, 1000);
// }


// // EJECUCIÓN DEL PROCESO

// descargarArchivo('documento.pdf', (err, nombre) => {

//     if (err) {
//         console.log('Error:', err.message);
//         console.log('Proceso terminado');
//         return;
//     }

//     procesarArchivo(nombre, (err, resultado) => {

//         if (err) {
//             console.log('Error:', err.message);
//             console.log('Proceso terminado');
//             return;
//         }

//         console.log(resultado);

//         enviarCorreo((err, mensaje) => {

//             if (err) {
//                 console.log('Error:', err.message);
//                 console.log('Proceso terminado');
//                 return;
//             }

//             console.log(mensaje);
//             console.log('Proceso terminado');

//         });
//     });
// });








//las funciones ya no reciben un callback como parámetro, sino que devuelven una promesa.

// function saludarDespuesDe(nombre, segundos) {
//     return new Promise((resolve, reject) => {

//         if (segundos < 0) {
//             reject(new Error('Los segundos no pueden ser negativos'));
//             return;
//         }

//         setTimeout(() => {
//             resolve(nombre);
//         }, segundos * 1000);

//     });
// }

// function mostrarSaludo(nombre) {
//     console.log(`¡Hola, ${nombre}! ¿Cómo estás?`);
// }

// saludarDespuesDe('Ana', 2)
//     .then((nombre) => mostrarSaludo(nombre))
//     .catch((err) => console.log('Error:', err.message))
//     .finally(() => console.log('Fin del intento'));

// console.log('Esto se imprime primero');


// function prepararPanqueques() {
//     console.log('Preparando panqueques...');

//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('Panqueques listos para servir');
//         }, 3000);
//     });
// }

// function servirDesayuno(mensaje) {
//     console.log(mensaje);
// }

// function prepararJugo() {
//     console.log('Preparando jugo de naranja...');

//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('Jugo de naranja listo para servir');
//         }, 1000);
//     });
// }

// function servirJugo(mensaje) {
//     console.log(mensaje);
// }

// prepararPanqueques()
//     .then((mensaje) => {
//         servirDesayuno(mensaje);
//         return prepararJugo();
//     })
//     .then((mensaje) => {
//         servirJugo(mensaje);
//     })
//     .catch((err) => {
//         console.log('Error:', err.message);
//     })
//     .finally(() => {
//         console.log('Fin del intento');
//     });

    
//  function descargarArchivo(nombre) {
//     console.log(`Descargando ${nombre}...`);

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {

//             if (Math.random() < 0.3) {
//                 reject(new Error(`Falló la descarga de ${nombre}`));
//             } else {
//                 resolve(nombre);
//             }

//         }, 4000);
//     });
// }

// function procesarArchivo(nombre) {
//     console.log('Procesando archivo...');

//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('Archivo procesado');
//         }, 2000);
//     });
// }

// function enviarCorreo() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('Correo de confirmación enviado');
//         }, 1000);
//     });
// }


// // EJECUCIÓN DEL PROCESO

// descargarArchivo('documento.pdf')
//     .then((nombre) => {
//         return procesarArchivo(nombre);
//     })
//     .then((resultado) => {
//         console.log(resultado);
//         return enviarCorreo();
//     })
//     .then((mensaje) => {
//         console.log(mensaje);
//     })
//     .catch((err) => {
//         console.log('Error:', err.message);
//     })
//     .finally(() => {
//         console.log('Fin del intento');
//     });



// const ingredientes = [
//     { nombre: 'Pollo', tiempo: 1500 },
//     { nombre: 'Arroz', tiempo: 1000 },
//     { nombre: 'Verduras', tiempo: 1200 },
//     { nombre: 'Salsa', tiempo: 800 },
//     { nombre: 'Especias', tiempo: 500 },
// ];

// const cocineros = [
//     { nombre: 'Laura', ingredientes: ['Pollo', 'Especias'] },
//     { nombre: 'Andrés', ingredientes: ['Arroz'] },
//     { nombre: 'Sofía', ingredientes: ['Verduras', 'Salsa'] },
// ];

// // 1. Preparar un ingrediente
// function prepararIngrediente(ingrediente) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (ingrediente.nombre === 'Pollo') {
//                 reject(new Error('Se quemó el Pollo'));
//                 return;
//             }

//             resolve(ingrediente.nombre);
//         }, ingrediente.tiempo);
//     });
// }

// // 2. Un cocinero prepara sus ingredientes en secuencia
// function cocinar(cocinero) {
//     let tiempoTotal = 0;

//     let preparaciones = Promise.resolve([]);

//     cocinero.ingredientes.forEach((nombre) => {
//         const ingrediente = ingredientes.find((item) => item.nombre === nombre);

//         tiempoTotal = tiempoTotal + ingrediente.tiempo;

//         preparaciones = preparaciones.then((lista) => {
//             return prepararIngrediente(ingrediente).then((resultado) => {
//                 lista.push(resultado);
//                 return lista;
//             });
//         });
//     });

//     return preparaciones.then((lista) => {
//         return `${cocinero.nombre} terminó: ${lista.join(', ')} (${tiempoTotal} ms)`;
//     });
// }


// console.time('Tiempo total del pedido');

// // Promise.all(cocineros.map((cocinero) => cocinar(cocinero)))
// //     .then((resultados) => {
// //         resultados.forEach((resultado) => {
// //             console.log(resultado);
// //         });

// //         console.log('Pedido listo');
// //     })
// //     .catch((error) => {
// //         console.log('Error:', error.message);
// //     })
// //     .finally(() => {
// //         console.timeEnd('Tiempo total del pedido');
// //     });



// Promise.allSettled(cocineros.map((cocinero) => cocinar(cocinero)))
//     .then((resultados) => {
//         resultados.forEach((resultado, indice) => {
//             if (resultado.status === 'fulfilled') {
//                 console.log(resultado.value);
//             } else {
//                 console.log(cocineros[indice].nombre + ' no terminó:', resultado.reason.message);
//             }
//         });

//         console.log('Preparación de los cocineros finalizada');
//     })
//     .finally(() => {
//         console.timeEnd('Tiempo total del pedido');
//     });



    
server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
