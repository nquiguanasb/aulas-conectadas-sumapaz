/* Contenido de los 9 módulos del programa de capacitación 2027.
   Fuente: documentos MODULO 1 a 9 entregados por el área. Las preguntas marcadas con prop:true
   son propuestas (el módulo no traía evaluación o traía menos de 5 preguntas) y deben validarse con Calidad. */
const MODULOS = [
{
 id:'M1', tema:'MICROBIOLOGÍA E INOCUIDAD ALIMENTARIA', num:1, titulo:'Microbiología y contaminación cruzada', corto:'Microbiología', duracion:'2 horas', icono:'🦠',
 objetivo:'Reconocer los microorganismos, las fuentes de contaminación y las prácticas que protegen la salud de quienes consumen los alimentos.',
 tarjetas:[
  {t:'Lo que no se ve también enferma', x:'La microbiología estudia los <b>microorganismos</b>: seres tan pequeños que no se ven a simple vista.<ul><li><b>Bacterias:</b> Salmonella, E. coli, Listeria, Bacillus cereus.</li><li><b>Virus:</b> Norovirus, Rotavirus.</li><li><b>Hongos:</b> Aspergillus, Penicillium.</li><li><b>Parásitos:</b> Giardia, Toxoplasma, Trichinella.</li></ul><div class="nota">Un alimento puede tener microorganismos peligrosos <b>sin cambiar de olor, sabor ni apariencia</b>.</div>'},
  {t:'Tres tipos de contaminantes', x:'<ul><li><b>Biológicos:</b> bacterias, virus, parásitos, hongos y sus toxinas.</li><li><b>Físicos:</b> vidrio, metal, plástico, piedras, grapas, madera, cabello.</li><li><b>Químicos:</b> detergentes, desinfectantes, plaguicidas o lubricantes que no son aptos para alimentos.</li></ul>'},
  {t:'Contaminación cruzada', x:'Es el paso de un peligro de un alimento, persona, superficie o utensilio a otro alimento.<ul><li><b>Directa:</b> un alimento crudo toca uno cocido o listo para consumir.</li><li><b>Indirecta:</b> pasa por manos, cuchillos, tablas, mesones o recipientes mal lavados.</li></ul><b>Cómo evitarla:</b> separar crudos de listos para consumo, usar utensilios diferentes o limpiar y desinfectar entre tareas, lavarse las manos y guardar los alimentos tapados e identificados.'},
  {t:'Alérgenos', x:'Algunas personas reaccionan a componentes de ciertos alimentos (huevo, leche, maní, soya, pescado, cereales con gluten, entre otros). <b>Una cantidad pequeña puede causar una reacción.</b><ul><li>Revisa fichas técnicas y etiquetas.</li><li>Evita el contacto entre preparaciones con y sin el alérgeno.</li><li>Comunica de inmediato cualquier reporte de alergia.</li></ul>'},
  {t:'Qué hace crecer a los microorganismos', x:'<b>Temperatura, tiempo, humedad, nutrientes y pH.</b><br>Por eso controlamos:<ul><li>La cadena de frío.</li><li>La cocción y el mantenimiento en caliente.</li><li>El menor tiempo posible de los alimentos fuera de control de temperatura.</li><li>La limpieza y desinfección según los POES.</li><li>El uso de agua potable.</li></ul>'},
  {t:'Enfermedades transmitidas por alimentos (ETA)', x:'Una ETA aparece al consumir alimentos o agua contaminados.<ul><li><b>Infección:</b> se ingieren microorganismos vivos (ej. Salmonella).</li><li><b>Intoxicación:</b> se consume una toxina que ya estaba en el alimento.</li><li><b>Toxiinfección:</b> los microorganismos producen la toxina dentro del cuerpo.</li></ul><div class="nota">Si tienes diarrea, vómito o fiebre, <b>informa de inmediato a tu jefe</b> antes de manipular alimentos.</div>'},
  {t:'Muestras de referencia y material extraño', x:'<b>Muestra de referencia:</b> mínimo <b>100 g</b> de la preparación, en empaque limpio y cerrado, rotulada con preparación, fecha, hora, servicio y responsable. Sirve para respaldar la trazabilidad si hay una sospecha de ETA.<br><br><b>Material extraño:</b> si encuentras un objeto ajeno en un alimento, <b>no lo retires y sigas</b>: repórtalo de inmediato y activa el procedimiento.'}
 ],
 actividad:{tipo:'caso', t:'¿Qué harías?', situacion:'Una compañera corta pollo crudo y, en la misma tabla y sin lavarla, empieza a picar tomate para la ensalada.', opciones:[
  {x:'No pasa nada, el tomate se lava después.', ok:false, f:'La ensalada no se cocina: los microorganismos del pollo llegan directo al consumidor.'},
  {x:'Detenerla con respeto, retirar ese tomate, lavar y desinfectar la tabla y usar una tabla diferente.', ok:true, f:'Correcto. Es contaminación cruzada directa por la tabla. Se separa crudo de listo para consumo.'},
  {x:'Secar la tabla con un trapo y continuar.', ok:false, f:'Secar no elimina los microorganismos. Hay que limpiar y desinfectar.'}
 ]},
 preguntas:[
  {q:'¿Qué estudia la microbiología?', op:['La composición nutricional de los alimentos.','Los microorganismos y sus características.','El diseño de equipos de cocina.','La presentación de los platos.'], c:1},
  {q:'¿Cuál es un ejemplo de contaminante físico?', op:['Residuo de detergente.','Salmonella.','Fragmento de vidrio.','Norovirus.'], c:2},
  {q:'¿Cuál es un ejemplo de contaminación química?', op:['Una piedra en el arroz.','Restos de desinfectante en un utensilio por enjuague inadecuado.','Un cabello en una preparación.','Una bacteria en un alimento.'], c:1},
  {q:'La contaminación cruzada directa ocurre cuando:', op:['Un alimento crudo entra en contacto con uno listo para consumo.','Se limpia una superficie según el POES.','Se verifica la temperatura de cocción.','Se rotula un recipiente.'], c:0},
  {q:'¿Cuál práctica ayuda a prevenir la contaminación cruzada?', op:['Usar la misma tabla para crudos y cocidos sin higienizarla.','Almacenar alimentos sin protección.','Separar alimentos crudos y listos para consumo.','Limpiar solo al finalizar la semana.'], c:2},
  {q:'¿Qué es una ETA?', op:['Una enfermedad transmitida por alimentos o agua contaminados.','Una alteración exclusiva del sabor.','Un registro de temperatura.','Una técnica de almacenamiento.'], c:0},
  {q:'¿Qué diferencia una intoxicación de una infección alimentaria?', op:['No existe ninguna diferencia.','En la intoxicación se consume una toxina ya presente en el alimento; en la infección se ingieren microorganismos patógenos.','La infección siempre se debe a detergentes.','La intoxicación solo ocurre por objetos físicos.'], c:1},
  {q:'¿Para qué sirven las muestras de referencia?', op:['Para reemplazar todos los análisis de laboratorio.','Para respaldar la trazabilidad y apoyar una investigación ante una sospecha o desviación.','Para evaluar el sabor del alimento.','Para evitar el registro de temperaturas.'], c:1},
  {q:'¿Qué debe hacerse ante un hallazgo de material extraño en un alimento?', op:['Retirarlo y continuar sin reportar.','Probar el alimento para verificar si es seguro.','Reportar inmediatamente y activar el procedimiento establecido.','Mezclar el alimento con otra preparación.'], c:2}
 ]
},
{
 id:'M2', tema:'CULTURA DE CALIDAD Y COMPORTAMIENTOS ÉTICOS', num:2, titulo:'Cultura de inocuidad y comportamientos éticos', corto:'Cultura y ética', duracion:'1 hora', icono:'🤝',
 objetivo:'Fortalecer una cultura de calidad basada en la honestidad, la responsabilidad y la transparencia en cada registro y decisión.',
 tarjetas:[
  {t:'La calidad es una decisión diaria', x:'Cultura de calidad es hacer las cosas bien <b>incluso cuando nadie nos supervisa</b>.<ul><li>Cumplimos los procedimientos.</li><li>Comunicamos a tiempo las desviaciones.</li><li>Respondemos por nuestros errores.</li><li>Trabajamos en equipo para prevenir fallas.</li></ul><div class="nota">La calidad no es solo del área de Calidad: <b>es compromiso de todos</b>.</div>'},
  {t:'Siete comportamientos que promovemos', x:'<ol><li><b>Honestidad:</b> registrar datos reales, sin inventar ni cambiar resultados.</li><li><b>Responsabilidad:</b> cumplir BPM y procedimientos.</li><li><b>Transparencia:</b> informar a tiempo las novedades.</li><li><b>Respeto</b> con compañeros y personas.</li><li><b>Integridad:</b> decidir con evidencias.</li><li><b>Imparcialidad:</b> reportar sin ocultar por amistad o presión.</li><li><b>Mejora:</b> proponer soluciones y hacer seguimiento.</li></ol>'},
  {t:'Lo incorrecto y lo esperado', x:'<table class="tb"><tr><th>Situación</th><th>Incorrecto</th><th>Esperado</th></tr><tr><td>Temperaturas</td><td>Anotar una temperatura que no se midió</td><td>Medir, registrar y reportar el valor real</td></tr><tr><td>Recepción</td><td>Aceptar un producto que no cumple</td><td>Identificar, documentar y comunicar</td></tr><tr><td>Registros</td><td>Llenar formatos después, sin evidencia</td><td>Registrar a tiempo y con datos verificables</td></tr><tr><td>Auditorías</td><td>Ocultar o inventar información</td><td>Dar información objetiva</td></tr></table>'},
  {t:'Cada quien tiene su parte', x:'<ul><li><b>Líderes y gestores:</b> dan ejemplo y gestionan a tiempo las desviaciones.</li><li><b>Profesionales de calidad:</b> verifican de forma objetiva y acompañan las acciones correctivas.</li><li><b>Personal operativo:</b> aplica las BPM, cumple los controles y reporta las novedades.</li></ul><div class="nota">Un buen indicador nunca debe lograrse sacrificando la verdad o la seguridad del consumidor.</div>'}
 ],
 actividad:{tipo:'caso', t:'¿Qué harías?', situacion:'Un compañero comete un error en el proceso y te pide que no lo reportes.', opciones:[
  {x:'Guardar silencio para evitar problemas.', ok:false, f:'Ocultar el error puede afectar la inocuidad y se repetirá.'},
  {x:'Comunicar la situación de manera respetuosa y gestionar la corrección.', ok:true, f:'Correcto. La transparencia protege al consumidor y ayuda al equipo a mejorar.'},
  {x:'Corregirlo tú mismo sin decir nada.', ok:false, f:'Sin reporte no queda trazabilidad ni se analiza la causa.'}
 ]},
 preguntas:[
  {q:'Al verificar temperaturas, un alimento está por debajo del límite (65 °C). El responsable te pide registrar una temperatura superior para evitar un llamado de atención. ¿Qué haces?', op:['Registrar la temperatura que me solicitan.','Registrar el valor real, informar la desviación y gestionar la acción correspondiente.'], c:1},
  {q:'En la recepción identificas un producto con características organolépticas inadecuadas. ¿Qué haces?', op:['Aceptar el producto para evitar retrasos.','No recibir el producto, documentarlo en el formato de recepción e informar de inmediato al líder de la operación.'], c:1},
  {q:'Un compañero comete un error durante el proceso y te pide que no lo reportes. ¿Qué haces?', op:['Guardar silencio para evitar inconvenientes.','Comunicar la situación de manera respetuosa y gestionar la corrección.'], c:1},
  {q:'Durante una auditoría identificas que un formato fue diligenciado sin realizar la verificación. ¿Qué haces?', op:['Completar la información para que el registro quede bien presentado.','Informar la situación, conservar la trazabilidad y gestionar la no conformidad.'], c:1},
  {q:'¿De quién es la responsabilidad de la calidad en la operación?', op:['Solo del área de Calidad.','Solo de los supervisores.','De todas las personas que participan en el proceso.','Solo de la interventoría.'], c:2, prop:true}
 ]
},
{
 id:'M3', tema:'PROCEDIMIENTOS', num:3, titulo:'Procedimientos (POES, higiene, recepción y temperaturas)', corto:'Procedimientos', duracion:'2 horas', icono:'🧼',
 objetivo:'Aplicar los procedimientos de limpieza y desinfección, higiene personal, recepción, almacenamiento y control de temperaturas.',
 tarjetas:[
  {t:'Limpiar no es lo mismo que desinfectar', x:'<b>Limpieza:</b> quita la suciedad visible (restos, grasa, polvo) con detergente, agua y acción mecánica.<br><b>Desinfección:</b> reduce los microorganismos con un desinfectante aprobado.<div class="nota">Una superficie sucia <b>no se puede desinfectar bien</b>. Siempre se limpia primero.</div>'},
  {t:'Los 7 pasos de limpieza y desinfección', x:'<ol><li>Retirar residuos y restos de alimentos.</li><li>Aplicar el detergente en la dilución indicada.</li><li>Fregar, cepillar o restregar.</li><li>Enjuagar con agua potable.</li><li>Aplicar el desinfectante a la concentración del fabricante.</li><li>Respetar el tiempo de contacto, sin secar ni enjuagar antes.</li><li>Dejar secar al aire.</li></ol>Registra en <b>FOR-PSB-0455 Registro de producción</b>.'},
  {t:'Soluciones y químicos', x:'<ul><li>Mide producto y agua según la tabla del proveedor.</li><li><b>Verifica la concentración con tirillas</b> compatibles con el desinfectante y respeta el tiempo de contacto.</li><li>Guarda los químicos separados de los alimentos y <b>sin trasvasar</b>.</li><li>Si hay un derrame: usa el <b>kit antiderrames</b> con los EPP y sigue las indicaciones del proveedor.</li></ul>'},
  {t:'Higiene personal', x:'<b>Lávate las manos:</b> antes de iniciar labores, al cambiar de actividad, después de ir al baño, de toser o tocarte la cara y de recoger residuos.<br><br><b>Orden de la dotación:</b> retirar joyas y recoger el cabello → cofia → retirar ropa de calle → uniforme → tapabocas → delantal → guantes (y monogafas si aplica).<br><br>En el área de manipulación: sin joyas, sin celular y sin comer.'},
  {t:'Recepción y almacenamiento', x:'<ul><li>Refrigerados: recibir entre <b>0 °C y 4 °C</b>.</li><li>Revisa olor, color, textura, empaque y fecha de vencimiento.</li><li>Almacena con <b>PVPS: Primero en Vencer, Primero en Salir</b>.</li></ul>'},
  {t:'Temperaturas que protegen', x:'<div class="big">Cocción ≥ 75 °C<br>Distribución en caliente ≥ 65 °C</div>Mide y registra siempre el valor real. Si está fuera de rango, informa y aplica la acción correctiva.'}
 ],
 actividad:{tipo:'ordenar', t:'Ordena los pasos', instruccion:'Toca los pasos de limpieza y desinfección en el orden correcto.', pasos:['Retirar residuos y restos de alimentos','Aplicar detergente en la dilución indicada','Fregar, cepillar o restregar','Enjuagar con agua potable','Aplicar el desinfectante','Respetar el tiempo de contacto','Dejar secar al aire']},
 preguntas:[
  {q:'¿Cuál es la diferencia entre limpieza y desinfección?', op:['Son lo mismo y se pueden usar indistintamente.','La limpieza elimina suciedad y residuos; la desinfección reduce los microorganismos a niveles aceptables.','La limpieza elimina microorganismos y la desinfección retira la grasa.','La desinfección se realiza antes de la limpieza.'], c:1},
  {q:'¿Cuál es el orden correcto del procedimiento de limpieza y desinfección?', op:['Aplicar desinfectante, enjuagar y luego retirar residuos.','Retirar residuos, aplicar detergente, acción mecánica, enjuagar, aplicar desinfectante y respetar el tiempo de contacto.','Aplicar detergente y dejar secar sin enjuagar.','Aplicar desinfectante y secar de inmediato con un paño.'], c:1},
  {q:'Después de preparar una solución desinfectante, ¿qué se debe hacer para asegurar que sea eficaz?', op:['Verificar la concentración con tirillas compatibles y respetar el tiempo de contacto del fabricante.','Confiar en que quedó bien porque se midió a ojo.','Agregar más producto para asegurar su efecto.','Usar cualquier tirilla disponible.'], c:0},
  {q:'¿En qué momentos se debe realizar el lavado de manos?', op:['Solo al iniciar la jornada.','Únicamente cuando las manos se ven sucias.','Antes de iniciar labores, después de cada cambio de actividad, de ir al baño, de toser o tocar la cara y de recoger residuos.','Solo al terminar el turno.'], c:2},
  {q:'Al recibir un alimento refrigerado, ¿cuál es el rango de temperatura adecuado?', op:['Entre 0 °C y 4 °C.','Entre 5 °C y 10 °C.','Entre –12 °C y –18 °C.','Temperatura ambiente.'], c:0},
  {q:'¿Qué indica el método PVPS (Primero en Vencer, Primero en Salir)?', op:['Usar primero los productos más nuevos.','Almacenar los productos sin orden.','Utilizar primero los productos con fecha de vencimiento más próxima.','Rotar los alimentos cada seis meses.'], c:2},
  {q:'¿Qué temperaturas se deben garantizar en la cocción y en el mantenimiento en caliente durante la distribución?', op:['≥60 °C en la cocción y ≥50 °C en la distribución.','≥75 °C en la cocción y ≥65 °C en la distribución.','≥65 °C en la cocción y ≥75 °C en la distribución.','≥70 °C en ambas etapas.'], c:1},
  {q:'Si ocurre un derrame de un producto químico, ¿qué se debe hacer?', op:['Limpiarlo con un trapero y agua.','Esparcirlo con un paño común para que se seque.','Usar el kit antiderrames con los EPP adecuados y seguir las indicaciones del proveedor.','Ignorarlo si no hay alimentos cerca.'], c:2}
 ]
},
{
 id:'M4', tema:'SALIDAS NO CONFORMES (SNC) INTERNAS Y EXTERNAS', num:4, titulo:'Salidas no conformes (SNC)', corto:'Salidas no conformes', duracion:'2 horas', icono:'🚫',
 objetivo:'Identificar, controlar y reportar las salidas no conformes para que ningún producto no inocuo llegue al consumidor.',
 tarjetas:[
  {t:'¿Qué es una salida no conforme?', x:'Es un producto, servicio o actividad que <b>no cumple los requisitos definidos</b>.<br>Se maneja con el <b>Procedimiento PRO-PSB-0017</b> para el manejo de salidas no conformes o productos potencialmente no inocuos.'},
  {t:'Externa o interna', x:'<ul><li><b>Externa (producto o proveedor):</b> se detecta en materias primas, insumos o condiciones de entrega. Ej.: leche cortada, carne con olor desagradable, fruta con moho.</li><li><b>Interna:</b> nace en nuestra operación: preparación, conservación, manipulación o servicio. Ej.: huevo almacenado a más de 4 °C.</li></ul>'},
  {t:'Bajo o alto impacto', x:'<ul><li><b>Bajo impacto:</b> falla leve que afecta la calidad pero <b>no pone en riesgo la inocuidad</b>.</li><li><b>Alto impacto:</b> puede causar enfermedad. El producto se <b>aísla, rotula y retira</b> en el menor tiempo; la recolección se hace el mismo día del reporte.</li></ul>'},
  {t:'Qué hacer al encontrarla', x:'<ol><li><b>Aislar</b> el producto.</li><li><b>Rotular</b> con el rótulo rojo de “Salida no conforme”.</li><li><b>Reportar</b> de inmediato al líder.</li><li><b>Registrar</b>: FOR-PSB-0029 (novedad) y, si se da de baja, FOR-PSB-0235 Control de productos de baja.</li></ol>Si no hay SNC en recepción, se registra en FOR-PSB-0014 Control de recepción.'},
  {t:'Dónde se detectan', x:'En <b>todas las etapas</b>: recepción, almacenamiento, alistamiento, producción, ensamble y distribución. Revisa diariamente color, olor, sabor, textura, apariencia, temperatura y rótulo.'}
 ],
 actividad:{tipo:'clasificar', t:'¿Alto o bajo impacto?', instruccion:'Clasifica cada situación.', categorias:['Alto impacto','Bajo impacto'], items:[
  {x:'Leche que llega cortada o con grumos', c:0},
  {x:'Huevo líquido pasteurizado recibido a 12 °C', c:0},
  {x:'Carne con olor desagradable', c:0},
  {x:'Carne con trozos más grandes que lo especificado', c:1},
  {x:'Fruta con moho', c:0}
 ]},
 preguntas:[
  {q:'¿Qué es una Salida No Conforme (SNC) dentro del sistema de calidad e inocuidad?', op:['Una acción o producto que supera los estándares establecidos.','Una desviación en un producto que no cumple con los requisitos definidos.','Un procedimiento adicional de control de calidad.','Un registro opcional en caso de presentarse inconvenientes.'], c:1},
  {q:'Si durante la recepción se detecta que la leche llega cortada o presenta grumos, ¿cómo se clasifica?', op:['SNC de bajo impacto.','SNC interna.','SNC de alto impacto.','No se considera una SNC.'], c:2},
  {q:'Una Salida No Conforme de bajo impacto equivale a:', op:['Una falta leve que no pone en riesgo la inocuidad, pero afecta la calidad.','Una desviación grave que puede causar enfermedad.','Un error administrativo sin importancia.','Una situación que requiere desecho inmediato.'], c:0},
  {q:'Cuando se detecta un producto con una SNC de alto impacto, la acción correcta es:', op:['Liberarlo y utilizarlo en el siguiente proceso.','Aislarlo, rotularlo y retirarlo de la operación en el menor tiempo posible.','Corregirlo agregando ingredientes.','Guardarlo para una revisión posterior sin aislarlo.'], c:1},
  {q:'¿Cuál de las siguientes situaciones NO corresponde a una Salida No Conforme?', op:['Frutas con presencia de moho.','Personal sin la dotación completa.','Producto en buen estado, con temperatura y rótulo correctos.','Carne con olor desagradable.'], c:2},
  {q:'En almacenamiento, un producto cambia de olor, color o textura aunque se mantuvo en condiciones adecuadas. Se trata de:', op:['Una desviación organoléptica que debe registrarse como SNC por producto (proveedor).','Un error de empaque sin importancia.','Un fallo de almacenamiento que no requiere registro.','Un defecto visual que no requiere ninguna acción.'], c:0},
  {q:'Un lote de huevo líquido pasteurizado llega a 12 °C, cuando el rango permitido es de 0 °C a 4 °C. ¿Qué acción procede?', op:['Recibirlo y almacenarlo.','No recibir el producto y reportar una SNC por producto (proveedor).','Mezclarlo con otro lote frío para compensar la temperatura.','Usarlo de inmediato para evitar pérdidas.'], c:1}
 ]
},
{
 id:'M5', tema:'AMBIENTAL', num:5, titulo:'Ambiental', corto:'Ambiental', duracion:'1 hora', icono:'🌱',
 objetivo:'Separar bien los residuos, manejar el aceite usado y usar con responsabilidad el agua, la energía y el gas.',
 tarjetas:[
  {t:'Separemos los residuos', x:'<div class="bins"><div class="bin v"><b>Verde</b><br>Orgánicos: restos de comida, cáscaras de frutas y verduras.</div><div class="bin b"><b>Blanco</b><br>Aprovechables limpios: cartón, papel, bolsas limpias de arroz o pasta.</div><div class="bin n"><b>Negro</b><br>No aprovechables: empaques sucios de comida, guantes, tapabocas y cofias usadas.</div></div>'},
  {t:'Aceite vegetal usado (AVU)', x:'<ul><li>Se guarda en <b>bidón tapado y rotulado</b>, en el cuarto de residuos, lejos de los alimentos.</li><li>Se entrega solo a un <b>proveedor autorizado</b>.</li><li><b>Nunca</b> se vierte en lavaplatos, sifones, sanitarios ni en el suelo, ni siquiera con agua caliente.</li></ul>'},
  {t:'Agua, energía y gas', x:'<ul><li>Usa solo el agua necesaria; no dejes llaves abiertas ni uses mangueras para lavar.</li><li><b>Reporta de inmediato</b> llaves con fuga.</li><li>Apaga los equipos que ya no necesitas.</li><li>Verifica que lavaplatos y sifones tengan rejilla.</li></ul><div class="nota">Producir 1 kg de carne de res consume cerca de 15.000 litros de agua: no desperdiciar comida también cuida el agua.</div>'},
  {t:'Sobrantes del servicio', x:'Los alimentos que quedan después del servicio <b>no se vuelven a servir</b> ni se mezclan con alimentos nuevos. Se disponen según el procedimiento.<br><br>Registros: plantilla ambiental (FOR-PSB-010-0005 en comedores, FOR-PSB-0031 en sedes) y consumo de agua (FOR-PSB-010-0008 donde aplique).'}
 ],
 actividad:{tipo:'clasificar', t:'Clasifica y registra', instruccion:'¿A dónde va cada residuo?', categorias:['Verde (orgánico)','Blanco (aprovechable)','Negro (no aprovechable)','Bidón AVU'], items:[
  {x:'Cáscaras de banano', c:0},
  {x:'Cartones de huevo', c:1},
  {x:'Aceite usado de la freidora', c:3},
  {x:'Descomida del servicio', c:0},
  {x:'Bolsas limpias de arroz', c:1},
  {x:'Guantes y tapabocas usados', c:2}
 ]},
 preguntas:[
  {q:'¿Cuál es el principal propósito de aplicar buenas prácticas ambientales?', op:['Aumentar el consumo de recursos durante la operación.','Reducir el impacto ambiental mediante el uso responsable de los recursos y el manejo adecuado de los residuos.','Disminuir el tiempo destinado a las actividades de limpieza.','Generar mayor cantidad de residuos aprovechables.'], c:1},
  {q:'El aceite vegetal usado (AVU) puede desecharse por el desagüe si se mezcla con agua caliente.', op:['Verdadero.','Falso.'], c:1},
  {q:'¿Qué se debe hacer cuando se identifica una llave con fuga de agua en el área de lavado?', op:['Ignorarla porque la cantidad de agua que pierde es mínima.','Reportar la novedad oportunamente para gestionar su reparación.','Continuar utilizando la llave sin reportar la fuga.','Continuar las actividades sin informar la situación.'], c:1},
  {q:'¿Cuál de las siguientes acciones contribuye al uso responsable de la energía en el comedor?', op:['Dejar los equipos encendidos después de finalizar las actividades.','Mantener conectados los carros isotérmicos toda la jornada, aunque no sea necesario.','Apagar los equipos que ya no se requieren, de acuerdo con los procedimientos.','Encender todos los equipos al iniciar la jornada, aunque no se vayan a utilizar.'], c:2},
  {q:'Durante la limpieza del comedor, ¿cuál es la práctica adecuada para evitar el desperdicio de agua?', op:['Utilizar mangueras para facilitar el lavado.','Mantener las llaves abiertas durante toda la actividad.','Utilizar únicamente el agua necesaria y los implementos establecidos.','Dejar correr el agua mientras se realizan otras actividades.'], c:2},
  {q:'¿Cuáles de los siguientes residuos deben depositarse en el recipiente negro?', op:['Bolsas limpias de empaques de alimentos y cajas de cartón.','Empaques impregnados de alimentos, guantes, tapabocas y cofias usadas.','Papel limpio y cartón.','Bolsas limpias de arroz, pasta y lentejas.'], c:1},
  {q:'Al finalizar el servicio quedaron alimentos. ¿Qué se debe hacer?', op:['Guardarlos para servirlos nuevamente en otro momento.','Mezclarlos con alimentos que aún no han sido servidos.','Gestionar su disposición según los procedimientos, sin reutilizarlos para el consumo.','Refrigerarlos para utilizarlos al día siguiente.'], c:2}
 ]
},
{
 id:'M6', tema:'TRAZABILIDAD', num:6, titulo:'Trazabilidad', corto:'Trazabilidad', duracion:'1 hora', icono:'🔎',
 objetivo:'Registrar de forma clara, completa y oportuna cada etapa para poder reconstruir la historia de un alimento.',
 tarjetas:[
  {t:'Cada alimento tiene una historia', x:'La <b>trazabilidad</b> es poder identificar y seguir el recorrido de un alimento por todas las etapas: de dónde viene, cuándo llegó, cómo se guardó, qué se hizo y a dónde fue.<ul><li>Evita que productos contaminados lleguen al consumidor.</li><li>Permite retirar solo lo afectado.</li><li>Demuestra con evidencia que hacemos las cosas bien.</li></ul><div class="nota">Es responsabilidad de <b>todas</b> las personas que intervienen en la operación.</div>'},
  {t:'Paso 1. Recepción', x:'Es el <b>primer punto de control</b>. Se registra: punto, responsable, código interno, hora, materia prima, <b>lote</b>, <b>fecha de vencimiento</b>, proveedor, cantidad, <b>temperatura</b>, características organolépticas (C/NC), condiciones del vehículo (C/NC), documentos SST del transportador (C/NC) y quién recibe.<div class="nota"><b>Código interno</b> = día, mes y dos últimas cifras del año, <b>sin puntos ni barras</b>. Ej.: 15 de marzo de 2027 → <b>150327</b>.</div>'},
  {t:'Paso 2. Almacenamiento', x:'<ul><li>Rotular según la guía de rotulación.</li><li>Verificar fechas de vencimiento.</li><li>Tomar temperatura de neveras, cavas y alimentos de alto riesgo: <b>3 veces al día en comedores y planta SIAT, 2 veces al día en jardines</b>.</li><li>Registrar en <b>FOR-PSB-0016</b> y anotar acciones correctivas si hay desviación.</li></ul>'},
  {t:'Paso 3. Alistamiento', x:'<ul><li>Validar el código interno de los alimentos de alto riesgo.</li><li>Consultar protocolo de alistamiento y recetario.</li><li>Rotular según la vida útil del protocolo.</li><li>El código interno del alistamiento es la <b>fecha del alistamiento</b>, no la de recepción.</li><li>Apoyo: FOR-PSB-0044 Costo diario y entrega a producción.</li></ul>'},
  {t:'Enfriamiento, producción y distribución', x:'<ul><li><b>Enfriamiento:</b> temperatura inicial, final y tiempo que tardó.</li><li><b>Producción:</b> registrar en el formato de control de producción.</li><li><b>Distribución:</b> temperatura del producto en la sede destino, nombre de la sede y de quien entrega.</li></ul>Registrar no es solo llenar formatos: es dejar evidencia real de lo que pasó.'}
 ],
 actividad:{tipo:'texto', t:'Arma el código interno', instruccion:'Recibes materia prima el 7 de abril de 2027. Escribe el código interno (solo números, sin puntos ni barras).', respuesta:'070427', pista:'Día (07) + mes (04) + dos últimas cifras del año (27).'},
 preguntas:[
  {q:'¿Qué es la trazabilidad?', op:['Limpiar los equipos al final del día.','La capacidad de identificar y seguir el recorrido de un alimento por todas las etapas.','Revisar el menú del día.','Controlar la asistencia del personal.'], c:1, prop:true},
  {q:'¿Cuál es el primer punto de control de la trazabilidad?', op:['Distribución.','Alistamiento.','Recepción de materia prima.','Lavado de menaje.'], c:2, prop:true},
  {q:'En el formato de recepción, ¿cómo se escribe el código interno?', op:['Con el nombre del proveedor.','Con día, mes y las dos últimas cifras del año, sin puntos ni barras.','Con el número de lote.','Con la hora de llegada.'], c:1, prop:true},
  {q:'¿Cuántas veces al día se registra la temperatura de los alimentos de alto riesgo en comedores escolares?', op:['Una.','Dos.','Tres.','Solo cuando hay una novedad.'], c:2, prop:true},
  {q:'¿De quién es la responsabilidad de la trazabilidad?', op:['Solo del supervisor.','Solo del proveedor.','De todas las personas que intervienen en la operación.','Solo de la interventoría.'], c:2, prop:true}
 ]
},
{
 id:'M7', tema:'NORMATIVIDAD Y RESPONSABILIDAD LEGAL DEL MANIPULADOR', num:7, titulo:'Normativa y responsabilidades del manipulador', corto:'Normativa', duracion:'2 horas', icono:'⚖️',
 objetivo:'Conocer las normas sanitarias que regulan la operación, las responsabilidades del manipulador y las actuaciones de la autoridad sanitaria.',
 tarjetas:[
  {t:'Normas que regulan nuestra operación', x:'<ul><li><b>Resolución 2674 de 2013:</b> requisitos sanitarios y Buenas Prácticas de Manufactura para quienes manipulan alimentos.</li><li><b>Resolución 5109 de 2005:</b> rotulado y etiquetado.</li><li><b>Resolución 2492 de 2022:</b> etiquetado nutricional y sellos frontales de advertencia.</li><li><b>Resolución 2115 de 2007:</b> calidad del agua para consumo humano.</li><li><b>Resolución 1407 de 2022:</b> criterios microbiológicos de alimentos y bebidas.</li></ul>'},
  {t:'Lo que debe decir una etiqueta', x:'Nombre del alimento, lista de ingredientes, contenido neto, <b>lote</b>, <b>fecha de vencimiento</b>, fabricante o importador, alérgenos, condiciones de conservación y rotulado frontal.<div class="nota">Los sellos de advertencia son <b>octágonos con fondo negro y borde blanco</b>.</div>'},
  {t:'Agua potable', x:'El agua para consumo debe cumplir parámetros <b>físicos, químicos y microbiológicos</b>. No debe presentar color, olor ni sabor extraños.'},
  {t:'La visita de la autoridad sanitaria', x:'El <b>acta sanitaria</b> evalúa infraestructura, higiene, almacenamiento, manipulación y trazabilidad.<br>Se consideran desviaciones, entre otras:<ul><li>Alimentos sin rótulo ni fecha de vencimiento.</li><li>Fríos por encima de 4 °C o calientes por debajo de 60 °C.</li><li>Alimentos con moho, empaques inflados o vencidos.</li></ul>'},
  {t:'Consecuencias y compromiso', x:'Los incumplimientos pueden llevar a requerimientos, medidas sanitarias de seguridad (como decomisos o cierres) y sanciones. Ej.: permitir que alimentos vencidos o contaminados estén disponibles para el consumo.<div class="nota">Cumplimos por <b>compromiso con la salud pública</b>, no por miedo a la sanción: hacemos lo correcto incluso cuando nadie observa.</div>'}
 ],
 actividad:{tipo:'caso', t:'¿Qué harías?', situacion:'Revisando la bodega encuentras un paquete de alimento sin rótulo y sin fecha de vencimiento.', opciones:[
  {x:'Usarlo primero para que no se pierda.', ok:false, f:'Sin rótulo ni fecha es una no conformidad sanitaria: no se puede garantizar su inocuidad.'},
  {x:'Separarlo, no usarlo e informar al líder para gestionarlo como no conforme.', ok:true, f:'Correcto. La autoridad lo consideraría una desviación frente a la normativa.'},
  {x:'Ponerle una fecha aproximada.', ok:false, f:'Inventar información es una falta ética y sanitaria.'}
 ]},
 preguntas:[
  {q:'¿Cuál es el objetivo de la Resolución 2674 de 2013?', op:['Controlar precios.','Regular la manipulación de alimentos y sus requisitos sanitarios.','Promover el fútbol.'], c:1},
  {q:'¿Qué debe incluir una etiqueta según la Resolución 5109?', op:['Solo el nombre del producto.','Lista de ingredientes, lote, información del fabricante, fecha de vencimiento y contenido neto, entre otros.','Nombre del jugador favorito.'], c:1},
  {q:'¿Cuáles son los 3 tipos de requisitos para garantizar la potabilidad del agua?', op:['Cloro, pH y salinidad.','Parámetros físicos, químicos y microbiológicos.','Sabor, viscosidad y densidad.'], c:1},
  {q:'La Resolución 1407 de 2022 tiene como objeto:', op:['Establecer sanciones penales para productores.','Definir los criterios microbiológicos que deben cumplir los alimentos y bebidas para consumo humano.','Regular exclusivamente los productos lácteos.','Fijar precios máximos para productos alimenticios.'], c:1},
  {q:'¿Qué forma deben tener los sellos de advertencia frontal?', op:['Círculos negros con letras blancas.','Cuadrados amarillos con letras negras.','Octágonos con fondo negro y borde blanco.','Triángulos invertidos en rojo.'], c:2},
  {q:'¿Qué aspectos se evalúan en un acta sanitaria?', op:['Únicamente la limpieza de los utensilios.','Solo el comportamiento del personal.','Infraestructura, higiene, almacenamiento, manipulación y trazabilidad de los alimentos.','Las ventas y utilidades del establecimiento.'], c:2},
  {q:'Cuando la autoridad encuentra alimentos sin rotular ni fecha de vencimiento, se considera:', op:['Un detalle menor.','Una desviación o no conformidad frente a la normativa sanitaria.','Un requerimiento estético.','Un cambio permitido por la empresa.'], c:1},
  {q:'La responsabilidad del manipulador no debe basarse en el miedo a las sanciones, sino en:', op:['La presión del supervisor.','El compromiso personal con la salud pública.','La costumbre del trabajo.','El cumplimiento mecánico de normas.'], c:1},
  {q:'¿Cuál de las siguientes acciones refleja una verdadera cultura de la inocuidad?', op:['Cumplir las normas solo cuando hay inspección.','Ignorar irregularidades si no generan quejas.','Hacer lo correcto incluso cuando nadie observa.','Priorizar la rapidez sobre la limpieza.'], c:2},
  {q:'¿Cuál situación puede dar lugar a una sanción administrativa de las autoridades sanitarias?', op:['Reportar oportunamente las fallas en el almacenamiento.','Cumplir las temperaturas de conservación y los procedimientos de limpieza.','Permitir que alimentos vencidos o contaminados estén disponibles para el consumo.','Implementar acciones correctivas para subsanar no conformidades.'], c:2}
 ]
},
{
 id:'M8', tema:'ESTANDARIZACIÓN', num:8, titulo:'Estandarización', corto:'Estandarización', duracion:'Por definir', icono:'📏',
 objetivo:'Seguir el mismo estándar en cada etapa para que cada consumidor reciba la porción y la calidad publicadas en el menú.',
 tarjetas:[
  {t:'¿Por qué estandarizar?', x:'Estandarizar es que <b>todo el equipo trabaje con los mismos criterios</b>, desde la recepción hasta el lavado, y que cada estudiante reciba la porción de su grupo de edad.<div class="nota">No cumplir la porción publicada genera quejas (PQR) y pérdida de confianza.</div>'},
  {t:'Recepción y almacenamiento', x:'<ul><li>Revisar color, olor, textura, apariencia, empaque y embalaje.</li><li>Organizar por familias según el inventario del ICO.</li><li>Máximo <b>25 kg por entrepaño</b>.</li><li>Líquidos y pesados (como el aceite) en la parte <b>inferior</b>.</li><li>Lo ya alistado, embalado y rotulado va <b>arriba</b>; las materias primas, abajo.</li></ul>'},
  {t:'Alistamiento y preparación', x:'<ul><li>Cruzar el ciclo de menú, la receta estándar y el formato de requisición y entrega a producción.</li><li>Usar los cortes del recetario y la tabla fotográfica.</li><li>Verificar la materia prima completa en peso neto.</li><li><b>Prueba organoléptica:</b> la hace el <b>Gestor 2, el Supervisor de Estandarización o la persona designada</b>, <b>40 minutos antes</b> de surtir la línea.</li></ul>'},
  {t:'Distribución', x:'<ul><li>El <b>tablero de gramajes</b> dice cuánto servir y el <b>rotafolio</b> cómo ubicarlo en el plato.</li><li>Se prepara el <b>plato muestra</b> (y el vaso muestra si hay bebida).</li><li>En comedores escolares se verifica la estandarización <b>cada 30 platos</b>.</li></ul>'},
  {t:'Lavado', x:'<ul><li>Organizar el tren de lavado y llenar pocetas hasta el nivel permitido.</li><li>Usar las diluciones de la tabla del proveedor.</li><li><b>Validar la concentración con tirillas cada vez que se cambia la solución.</b></li><li>Verificar que el menaje quede limpio y desinfectado antes de guardarlo.</li></ul>'}
 ],
 actividad:{tipo:'ordenar', t:'Ordena las etapas', instruccion:'Toca las etapas de la operación en el orden correcto.', pasos:['Recepción','Almacenamiento','Alistamiento','Preparación','Distribución','Lavado']},
 preguntas:[
  {q:'¿Cuándo debe realizarse la prueba organoléptica?', op:['30 minutos antes del servicio.','40 minutos antes de surtir la línea.','Al finalizar la distribución.','Al terminar la preparación.'], c:1},
  {q:'¿Cuál es la capacidad máxima permitida por entrepaño en almacenamiento de abarrotes?', op:['15 kg.','20 kg.','25 kg.'], c:2},
  {q:'En comedores escolares, ¿cada cuántos platos se debe realizar la estandarización durante la distribución?', op:['Cada 15 platos.','Cada 30 platos.','Cada 50 platos.'], c:1},
  {q:'¿Quién debe realizar la prueba organoléptica?', op:['La persona que preparó el alimento.','El Gestor 2, el Supervisor de Estandarización o la persona designada.','Cualquier auxiliar de cocina.'], c:1},
  {q:'¿Qué se debe hacer cada vez que se cambia la solución desinfectante de lavado?', op:['Cambiar las canastillas.','Validar la concentración con tirillas.','Aumentar la cantidad de agua sin medir.'], c:1}
 ]
},
{
 id:'M9', tema:'SST', num:9, titulo:'Seguridad y salud en el trabajo (SST)', corto:'SST', duracion:'Por definir', icono:'⛑️',
 objetivo:'Identificar peligros, prevenir accidentes y saber cómo actuar y reportar ante un accidente de trabajo.',
 tarjetas:[
  {t:'¿Qué es SST?', x:'La Seguridad y Salud en el Trabajo busca <b>identificar, controlar y prevenir</b> los peligros para evitar lesiones y enfermedades.<br>En la cocina hay superficies calientes, utensilios cortopunzantes, pisos húmedos, químicos y cargas pesadas.<div class="nota">La seguridad se construye con las decisiones de todo el equipo.</div>'},
  {t:'Reconoce los peligros', x:'<ul><li><b>Físicos:</b> calor, ruido, golpes, cortes y caídas.</li><li><b>Químicos:</b> detergentes, desengrasantes y desinfectantes.</li><li><b>Biomecánicos:</b> levantar cargas, posturas y movimientos repetidos.</li></ul>Observa el área antes y durante la jornada e <b>informa</b> las condiciones inseguras.'},
  {t:'Prevención en el día a día', x:'<ul><li>Áreas <b>limpias, secas y despejadas</b>; no caminar rápido en zonas húmedas.</li><li>Usar los elementos de protección para recipientes calientes.</li><li>Químicos: leer instrucciones, <b>no mezclar</b>, no trasvasar y usar la protección requerida.</li><li>Antes de levantar una carga: revisar peso, tamaño y agarre, y pedir ayuda si se necesita. No girar el tronco.</li><li>Calzado de seguridad dañado: informar al jefe inmediato.</li></ul>'},
  {t:'Si ocurre un accidente', x:'<ol><li>Mantén la calma y verifica que el área sea segura.</li><li>Evita que la persona quede expuesta a nuevos peligros.</li><li>Pide apoyo y activa la ruta de atención (servicios de emergencia si se requiere).</li><li>No des medicamentos por tu cuenta.</li><li><b>Informa de inmediato al jefe</b> y sigue el canal de SST y la ARL.</li></ol>'}
 ],
 actividad:{tipo:'caso', t:'¿Qué harías?', situacion:'Vas a hacer limpieza profunda y una compañera propone mezclar dos productos químicos “para que limpie mejor”.', opciones:[
  {x:'Mezclarlos, así termina más rápido.', ok:false, f:'Mezclar químicos puede generar gases tóxicos y quemaduras.'},
  {x:'No mezclarlos, revisar la ficha técnica, usar guantes, gafas y tapabocas, y avisar antes de iniciar.', ok:true, f:'Correcto. Cada químico tiene su uso y su protección.'},
  {x:'Usarlos sin protección porque es poco tiempo.', ok:false, f:'La protección es obligatoria siempre que se manipulan químicos.'}
 ]},
 preguntas:[
  {q:'¿Cuál es la conducta adecuada antes de utilizar un producto químico de limpieza?', op:['Mezclarlo con otro producto para aumentar su efectividad.','Usarlo sin revisar sus indicaciones.','Consultar sus instrucciones, no mezclarlo con otras sustancias y utilizar la protección requerida.','Trasvasarlo a cualquier recipiente disponible.'], c:2},
  {q:'Si el calzado de seguridad está desgastado o dañado, ¿qué se debe hacer?', op:['Continuar la jornada con mayor precaución.','Informar al jefe inmediato y solicitar la gestión correspondiente.','Usar calzado particular sin informar.','Esperar hasta que ocurra un accidente.'], c:1},
  {q:'¿Qué acción contribuye a prevenir caídas en el área de trabajo?', op:['Dejar utensilios en los pasillos.','Mantener las áreas limpias, secas y despejadas.','Caminar rápidamente por las zonas húmedas.','Ignorar los daños en pisos o rejillas.'], c:1},
  {q:'¿Qué se debe considerar antes de levantar una carga?', op:['Levantarla de inmediato para terminar rápido.','Revisar su peso, dimensiones y puntos de agarre, y definir si se requiere ayuda.','Girar el tronco mientras se levanta.','Cargarla de forma que impida la visibilidad.'], c:1},
  {q:'¿Qué comportamiento demuestra una cultura de seguridad?', op:['Dejar la prevención solo en manos de los supervisores.','Continuar trabajando aunque se identifique un peligro.','Cumplir las medidas de prevención, cuidar al equipo y reportar oportunamente los riesgos.','Priorizar la rapidez sobre los procedimientos.'], c:2}
 ]
}
];
