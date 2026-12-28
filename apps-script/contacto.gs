// Formulario de contacto de ARANDU. Pasos de despliegue en README.md ("Contacto").
// Propiedad del script requerida: DESTINATARIO (correo que recibe las consultas).
// No guarda ni registra datos personales.

var TIPOS = {
  mobile: "Aplicación móvil",
  business: "Software empresarial",
  web: "Plataforma web",
  integration: "Integración de sistemas",
  consulting: "Consultoría",
  other: "Otro",
};

var LIMITE_ENVIOS = 10;
var VENTANA_SEGUNDOS = 600;

function doPost(e) {
  try {
    var destinatario = PropertiesService.getScriptProperties().getProperty("DESTINATARIO");
    if (!destinatario) return responder(false);

    var datos = JSON.parse(e.postData.contents);
    // Campo trampa: solo lo completan los robots. Se responde ok sin enviar.
    if (datos.hp_trampa) return responder(true);

    var nombre = texto(datos.name);
    var correo = texto(datos.email);
    var empresa = texto(datos.company);
    var mensaje = texto(datos.message);

    var valido =
      nombre.length >= 2 &&
      nombre.length <= 100 &&
      correo.length <= 160 &&
      /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(correo) &&
      empresa.length <= 120 &&
      Object.prototype.hasOwnProperty.call(TIPOS, datos.projectType) &&
      mensaje.length >= 20 &&
      mensaje.length <= 1200;
    if (!valido || !hayCupo()) return responder(false);

    var tipo = TIPOS[datos.projectType];
    MailApp.sendEmail({
      to: destinatario,
      replyTo: correo,
      subject: ("Consulta ARANDU: " + tipo + " - " + nombre).replace(/[\r\n\u2028\u2029]+/g, " "),
      body: [
        "Nombre: " + nombre,
        "Correo: " + correo,
        "Empresa: " + (empresa || "-"),
        "Tipo de proyecto: " + tipo,
        "",
        mensaje,
      ].join("\n"),
    });
    return responder(true);
  } catch (error) {
    return responder(false);
  }
}

// Ejecutar desde el editor para autorizar los permisos y probar el correo.
function probarEnvio() {
  var destinatario = PropertiesService.getScriptProperties().getProperty("DESTINATARIO");
  if (!destinatario) throw new Error("Falta la propiedad del script DESTINATARIO.");
  MailApp.sendEmail({
    to: destinatario,
    subject: "Prueba del formulario de ARANDU",
    body: "El script puede enviar correos.",
  });
}

function texto(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

// Tope total de envíos por ventana fija, para cuidar la cuota de correo.
function hayCupo() {
  var bloqueo = LockService.getScriptLock();
  bloqueo.waitLock(5000);
  try {
    var cache = CacheService.getScriptCache();
    var clave = "envios-" + Math.floor(Date.now() / (VENTANA_SEGUNDOS * 1000));
    var enviados = Number(cache.get(clave) || 0);
    if (enviados >= LIMITE_ENVIOS) return false;
    cache.put(clave, String(enviados + 1), VENTANA_SEGUNDOS);
    return true;
  } finally {
    bloqueo.releaseLock();
  }
}

function responder(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
