/* Configuración de Aulas conectadas Sumapaz.
   La clave de Supabase de este archivo es la PÚBLICA (publishable): con las reglas del script SQL
   solo permite AGREGAR resultados y leer la llave pública de cifrado. Nunca pongas aquí la clave secreta. */
window.AULA_CONFIG = {
  app: 'Aulas conectadas Sumapaz',
  version: '1.0.0',
  supabaseUrl: 'https://ypvghlljkhncrzbstyek.supabase.co',
  supabaseKey: 'sb_publishable_jibuGADrPiFNhAE1ihDwMw_o5DxWCcx',
  capacitador: 'ALEJANDRA CHACÓN',
  aprobar: 80,   // porcentaje mínimo para aprobar
  npreg: 5,      // preguntas por evaluación
  generos: ['FEMENINO', 'MASCULINO', 'OTRO'],
  tiposContrato: ['IMPULSO TEMPORAL'],
  cargos: ['MONITOR SUMAPAZ', 'AUXILIAR DE COCINA CONVENIOS'],
  colegios: [
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL ADELINA GUTIERREZ PALACIOS',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL EL RAIZAL',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL EL TABACO',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL LAGUNA VERDE',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL LAS ANIMAS',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL LOS RIOS',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL PEÑALIZA',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL SANTA ROSA DE NAZARETH',
    'COLEGIO CAMPESTRE JAIME GARZON (IED) - CENT EDUC DIST RURAL U.B LAS AURAS',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL EL CAPITOLIO',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL EL SALITRE',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL EL TOLDO',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL ERASMO VALENCIA',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL LA CONCEPCION',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL LAGUNITAS',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL LAS CHORRERAS',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL SAN ANTONIO',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL SAN JOSE',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL SAN JUAN',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL SANTO DOMINGO',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL TUNAL ALTO',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL TUNAL BAJO',
    'COLEGIO GIMNASIO DEL CAMPO JUAN DE LA CRUZ VARELA (IED) - CENT EDUC DIST RURAL U.B UNION'
  ],
  // BORRADOR: texto de autorización de tratamiento de datos. Debe revisarlo el área jurídica / protección de datos.
  autorizacionVersion: '2026-12-v1',
  autorizacionTexto: 'Autorizo de manera previa, expresa e informada a la Caja de Compensación Familiar COMPENSAR para recolectar, almacenar y usar mis datos personales (identificación, nombres, cargo, género, tipo de contrato y colegio) y los resultados de mis capacitaciones, con la finalidad de registrar mi asistencia, evaluar mi formación y reportarla a los entes que supervisan el contrato. Mi número de identificación se guardará cifrado. Conozco que puedo consultar, actualizar, rectificar y suprimir mis datos, y revocar esta autorización, conforme a la Ley 1581 de 2012 y sus decretos reglamentarios.'
};
