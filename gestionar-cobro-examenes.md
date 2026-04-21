segun la estructura que se ah seguido hasta ahora
Diseñar el flujo de la funcionalidad “Gestionar cobro de exámenes”
Integrando las nuevas pantallas relacionadas con el proceso de cobro.

📌 Pantallas a diseñar
1️⃣ Pantalla: Buscar orden para cobro

Elementos:

Título: “Gestionar cobro”

Campo de entrada: Código único de la orden

Botón primario: “Buscar”

Botón secundario: “Cancelar”

Mensaje de error: “Orden no encontrada”

Diseño limpio, institucional, profesional (sector salud)

2️⃣ Pantalla: Detalle de orden y total

Mostrar:

Datos del paciente (nombre y documento)

Código de la orden

Tabla con:

Nombre del examen

Precio unitario

Campo “Total a pagar” (calculado automáticamente, no editable)

Botones:

“Registrar pago”

“Volver”

3️⃣ Modal o Pantalla: Registrar pago

Elementos:

Campo: Método de pago (dropdown: Efectivo, Tarjeta, Transferencia)

Campo: Monto recibido

Texto visible: “Total a pagar: $XXX”

Validación visual si el monto no coincide con el total

Botón primario: “Confirmar pago”

Botón secundario: “Cancelar”

Debe contemplar estado de error:

“El monto no coincide con el total calculado”

4️⃣ Pantalla o Modal: Confirmación exitosa

Mostrar:

Mensaje visual de éxito: “Pago registrado correctamente”

Código de orden

Total pagado

Método de pago

Fecha y hora

Botón: “Generar comprobante”

Botón: “Finalizar”

5️⃣ Comprobante de pago (vista simple)

Diseño tipo recibo:

Logo del laboratorio

Datos del paciente

Código de orden

Lista de exámenes

Total pagado

Método de pago

Fecha y hora

Mensaje: “Gracias por su pago”

🎨 Estilo visual

Diseño profesional, limpio, minimalista

Colores institucionales del sector salud (azules suaves, blanco, gris claro)

Interfaz intuitiva para recepcionista

Componentes reutilizables (botones, tablas, inputs)

Buen espaciado y jerarquía visual clara

📌 Flujo UX esperado

Buscar orden →
Ver detalle y total →
Registrar pago →
Confirmación →
Generar comprobante