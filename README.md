# Aulas conectadas Sumapaz

Capacitación 2027 para el personal de las sedes rurales de Sumapaz. Funciona sin internet en celulares Android e iPhone. Los resultados se suben solos a la base de datos cuando el celular tiene señal.

- **App del personal:** `https://nquiguanasb.github.io/aulas-conectadas-sumapaz/`
- **Panel de administración:** `https://nquiguanasb.github.io/aulas-conectadas-sumapaz/admin.html`

## Puesta en marcha (una sola vez)

### 1. Base de datos (Supabase)
1. Entra a supabase.com → tu proyecto → **SQL Editor** → **New query**.
2. Abre `supabase/01_base_de_datos.sql`. En la última sección, cambia `correo.administrador@compensar.com` por el correo de cada administrador (una línea por persona).
3. Pega todo el contenido y pulsa **Run**. Debe decir *Success*.
4. Ve a **Authentication → Users → Add user → Create new user**. Escribe el mismo correo y una contraseña, y marca **Auto Confirm User**.
5. Ve a **Authentication → Sign In / Providers** y desactiva **Allow new users to sign up**. Así nadie más puede crear usuarios.

### 2. Publicar la app (GitHub Pages)
1. En el repositorio: **Settings → Pages**.
2. En *Source* elige **Deploy from a branch**. Rama `main`, carpeta `/ (root)`. Pulsa **Save**.
3. Espera uno o dos minutos. La dirección aparece arriba en esa misma página.

### 3. Activar la recepción de resultados
1. Abre el **panel de administración** e ingresa con el correo y la contraseña del paso 1.
2. La primera vez te pide crear la **frase de administrador**, de al menos 12 caracteres. Con ella se cifran las identificaciones.
   **Guárdala en un lugar seguro. Si se pierde, las identificaciones no se pueden recuperar.**
3. Desde ese momento los celulares empiezan a enviar resultados. Los que ya estaban guardados también se envían.

### 4. Repartir la app al personal
Comparte el enlace de la app (por WhatsApp o con un código QR). Cada persona, **con señal**, abre el enlace y la instala:
- **Android (Chrome):** botón **Instalar ahora**, o menú **⋮ → Instalar app**.
- **iPhone (Safari):** **Compartir ⬆️ → Agregar a inicio**.

Después funciona sin internet desde el ícono.

## Cómo funciona
- La primera pantalla pide los datos obligatorios: identificación, nombres completos, cargo, género, tipo de contrato y colegio, más la autorización de tratamiento de datos.
- Varias personas pueden usar el mismo celular. Al abrir la app se elige quién se va a capacitar.
- Cada evaluación queda guardada en el celular y se sube sola cuando hay señal: al terminar la evaluación, al abrir la app y cuando vuelve la conexión.
- **Las evaluaciones se pueden repetir.** Solo se envía la **mejor nota** de cada persona en cada módulo. Un nuevo intento reemplaza a la nota guardada únicamente si la supera; si no hay internet, el nuevo intento queda en cola en lugar del anterior. En empate se conserva la primera. El panel y el CSV muestran solo la mejor nota, con su número de intento; el panel permite ver también las notas anteriores superadas.
- **La identificación viaja y se guarda cifrada.** Solo el panel de administración, con la frase, la descifra. En pantalla se ve enmascarada (•••• 5149) y en el CSV sale completa.
- Cada persona puede descargar sus resultados en CSV desde **Mis resultados**.
- El CSV tiene estas columnas, en este orden: FECHA, MES, AÑO, IDENTIFICACIÓN, NOMBRES COMPLETOS, CARGO, GÉNERO, TIPO DE CONTRATO, COLEGIO, TEMA, CAPACITADOR, N.° INTENTO, EVALUACIÓN FINAL.

## Cambios frecuentes
| Quiero cambiar… | Archivo |
|---|---|
| Colegios, cargos, tipos de contrato, capacitador, texto de autorización | `config.js` |
| Tarjetas, actividades o preguntas de los módulos | `contenido.js` |

**Después de cualquier cambio**, sube el número de `VERSION` en `sw.js` (por ejemplo `acs-1.0.1`). Así los celulares descargan la nueva versión la próxima vez que abran la app con señal.

## Mantenimiento
- **Plan gratuito de Supabase:** si el proyecto pasa una semana sin actividad (por ejemplo, en vacaciones), Supabase lo pausa y avisa por correo antes. Para reactivarlo, entra a supabase.com y pulsa **Restore project**. No se pierde nada: los celulares guardan lo pendiente y lo envían después.
- **Copia de seguridad mensual:** en el panel, pulsa **Descargar reporte CSV** sin filtros y guarda el archivo en SharePoint. El plan gratuito no incluye copias automáticas.
- La clave de Supabase que está en `config.js` es la **pública**. Nunca pongas la clave secreta (*service_role*) en este repositorio.

> **Pendiente:** el texto de autorización de datos en `config.js` es un borrador. Debe revisarlo el área jurídica o de protección de datos de Compensar.
