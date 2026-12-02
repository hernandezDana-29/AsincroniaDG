Análisis 1.1 Al cambiar los valores, se imprime primero el mensaje que tiene el tiempo en 0 y después el de 200; entonces, por fin, sí cambia el orden.

Análisis 1.2 Procesar el pago de un pedido con tarjeta: Esta operación requiere comunicarse con servidores externos de una pasarela de pagos y esperar la validación del banco. Como esto depende de factores de red externos que toman unos segundos, debe ser asíncrono para evitar que la aplicación se bloquee o se congele, permitiendo mostrarle al usuario un mensaje de carga mientras se procesa la transacción.

Rastreo de la ubicación del repartidor en tiempo real: El mapa necesita consultar y recibir constantemente nuevas coordenadas de la posición del domiciliario. Hacerlo de forma asíncrona es fundamental para que estos datos se actualicen de manera fluida en un segundo plano, sin interrumpir ni congelar la pantalla, permitiendo que el usuario siga interactuando con la aplicación con total normalidad.

Analisis 2.1 Si a dividir le quito el return después de llamar al callback con el error, como nunca entró al if, la ausencia del return no afecta en nada y te da 5.

Análisis 2.2 Conviene que el error sea el primer parámetro y no el segundo porque así nos obliga a validar si algo salió mal antes de hacer cualquier otra cosa.

Análisis 3.1 El tiempo total es de solo 2 segundos (y no de 4.5 sumando todas) porque las tres tareas empiezan a correr al mismo tiempo (en paralelo).

Promise.all no espera a que una termine para arrancar la otra. Las lanza juntas y simplemente espera a que termine la más lenta de todas (la de 2 segundos), y con eso da por terminado todo el proceso.

Análisis 3.2 Si olvidas el return dentro de un .then(), el siguiente .then() no recibe el resultado de esa operación, sino que recibe undefined y se ejecuta de inmediato sin esperar a que la tarea realmente termine.

Ej: Imagina que estás preparando el desayuno y le pides un favor a tu amigo en cadena: le pides que vaya a exprimir el jugo de naranja (lo cual se demora unos minutitos) y luego, con ese jugo listo, que te lo sirva en el vaso para tomarlo. Si haces las cosas bien poniendo el regreso, esperas a que termine de exprimir, te entrega el jugo real y tú vas al siguiente paso con el vaso lleno. En cambio, si olvidas el regreso, es como si le pides el favor pero te fueras corriendo al siguiente paso sin esperar; como tu amigo apenas va por la mitad, cuando miras el vaso para servirlo lo encuentras vacío, porque nadie te entregó el resultado a tiempo.

Analisis 4.1 No imprime "Hola" de inmediato porque la función async devuelve una primera una promesa y no rl valor exacto.

Análisis 4.2 Las tareas que irían en secuencia serían traer el perfil del usuario, su ciudad y el clima de esa ciuedad. La que iria en paralelo serian las noticias del dia.

Análisis 5.1 En la versión 3 el orden de los mensajes es secuencial, si por el contrario no tuvieran await antes de cada función, el orden dependeria de cual termine de responder más rapido.

Analisis 5.2 Si quisiera que los tres se consultaran en orden, escribiria el codigo tomando su estructura actual de async/await.

Análisis 5.3 Fue más fácil con async/await.

Pregunta de analisis del ejercicio 3 :
Rta: Una solución tiene 3  niveles de anidamiento y 3 if (err). 

Pregunta de analisis del ejericio 4 :
Desaparecieron los 3 if (err) que utilizábamos en el ejercicio 3 con callbacks.
El manejo de erres se trasladó al .catch(), que permite manejar en un solo lugar los errores que ocurran durante la cadena de promesas.
.finally sirve para ejecutar una acción al finalizar el proceso, independientemente de si tuvo éxito o presentó un error.


Preguntas del ejercicio 5: 
El tiempo si coincide con lo medido. 

Si un ingrediente se quema (rechazo) y como use Promise.all no entrega el pedido completo porque como se rechazo una promesa Promise.all tambien se rechaza 