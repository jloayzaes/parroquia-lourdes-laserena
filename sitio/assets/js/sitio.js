/* ==========================================================================
   Parroquia Nuestra Señora de Lourdes · La Serena
   Único archivo de JavaScript del sitio.

   Hace tres cosas:
     1. Menú: desplegables en escritorio (CSS) y acordeón en móvil.
     2. Pastorales: muestra una categoría a la vez.
     3. Certificados: valida y envía el formulario y muestra la confirmación.

   Sin JavaScript el sitio sigue siendo utilizable: el menú queda abierto,
   las pastorales se muestran todas y el formulario se envía de forma normal.
   ========================================================================== */

/* --------------------------------------------------------------------------
   CONFIGURACIÓN  ·  formulario de certificados
   --------------------------------------------------------------------------
   El sitio es estático, así que el formulario necesita un servicio externo
   que reenvíe los datos al correo de la Secretaría.

   Conectado a FormSubmit el 30 de noviembre de 2026, contra la casilla de
   la Secretaría. **Falta el paso que no se puede hacer desde el código**:
   enviar el formulario una vez desde el sitio publicado, abrir el correo de
   confirmación que llega a esa casilla y pulsar su enlace. Hasta entonces
   FormSubmit responde con `success:"false"` y la página lo muestra como
   error, no como enviado.

   Si se deja esta línea vacía, el formulario vuelve a no enviar nada y a
   avisarlo en pantalla, que es como estuvo hasta hoy.

   Conviene cambiar la dirección por el alias de FormSubmit en cuanto esté
   activada: lo entrega al confirmar y evita publicar el correo en el
   JavaScript. No es urgente —el correo ya está en el pie de las trece
   páginas— pero es mejor práctica.
   -------------------------------------------------------------------------- */
var ENDPOINT_CERTIFICADOS = "https://formsubmit.co/ajax/secretariaplourdes@gmail.com";

/* Copia de la solicitud al correo de quien la pide.
   Apagada a propósito. FormSubmit tiene `_autoresponse` para eso, pero su
   documentación dice que no funciona con envíos por AJAX ni con el captcha
   apagado, y este formulario usa las dos cosas. Queda `_cc`, que manda a
   esa dirección el mismo correo que recibe Secretaría, y que no se ha
   podido probar sin un envío real. **Se enciende (true) solo después de
   comprobar con un envío autorizado que la copia llega**: con true, la
   confirmación dice «Te enviamos una copia», y eso no puede ser mentira. */
var COPIA_AL_SOLICITANTE = false;

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ------------------------------------------------------------------------
     1. Menú
     ------------------------------------------------------------------------ */
  function iniciarMenu() {
    var boton = document.querySelector(".menu__abrir");
    var lista = document.querySelector(".menu__lista");
    if (!boton || !lista) return;

    // La etiqueta dice lo que hará el botón. Lleva «menú» dentro, así que
    // coincide con el texto visible y el control por voz lo encuentra igual.
    function rotular(abierto) {
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
      boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    }
    rotular(false);

    boton.addEventListener("click", function () {
      rotular(lista.classList.toggle("menu__lista--abierta"));
    });

    // Cada botón "+" abre el submenú de su sección (solo en móvil)
    var desplegables = document.querySelectorAll(".menu__desplegar");
    Array.prototype.forEach.call(desplegables, function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".menu__item");
        if (!item) return;
        var abierto = item.classList.toggle("menu__item--abierto");
        btn.setAttribute("aria-expanded", abierto ? "true" : "false");
      });
    });

    // Escape cierra lo que esté abierto
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      // Si el panel del teléfono estaba abierto, el foco vuelve al botón que
      // lo abrió: si no, se queda en un enlace que acaba de desaparecer.
      var estaba = lista.classList.contains("menu__lista--abierta");
      lista.classList.remove("menu__lista--abierta");
      rotular(false);
      if (estaba && lista.contains(document.activeElement)) boton.focus();
      Array.prototype.forEach.call(
        document.querySelectorAll(".menu__item--abierto"),
        function (item) {
          item.classList.remove("menu__item--abierto");
          var b = item.querySelector(".menu__desplegar");
          if (b) b.setAttribute("aria-expanded", "false");
        }
      );
    });
  }

  /* ------------------------------------------------------------------------
     2. Pastorales: cinco áreas, una abierta a la vez, y un buscador
     Desde el 5 de diciembre de 2026, con el punto 15 del documento de
     cambios. En el HTML las cinco áreas están abiertas y su cabecera es un
     <h2> sin botón: sin JavaScript la página se lee entera y no queda ningún
     control muerto. Aquí la cabecera pasa a ser un botón con aria-expanded y
     queda abierta una sola: Catequesis, o la del ancla con que se llega.
     El ancla puede ser un área (#jovenes) o un grupo de dentro
     (#grupo-misioneros-uno), y #juvenil y #ministerios, las de antes, siguen
     llevando a su área.

     El buscador filtra por el nombre del grupo, o del área, mientras se
     escribe, y abre todas las áreas donde hay algo. Al vaciarlo vuelve el
     área que estaba abierta.
     ------------------------------------------------------------------------ */
  function iniciarPastorales() {
    var areas = document.querySelectorAll(".area");
    if (!areas.length) return;
    var ALIAS = { juvenil: "jovenes", ministerios: "espiritualidad" };
    var campo = document.getElementById("buscar-grupo");
    var resultado = document.querySelector(".buscador__vacio");
    var abierta = null;

    function normal(t) {
      return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/\s+/g, " ").trim();
    }

    var piezas = Array.prototype.map.call(areas, function (area) {
      var cabeza = area.querySelector(".area__cabeza");
      var cuerpo = area.querySelector(".area__cuerpo");
      cuerpo.id = "cuerpo-" + area.id;
      var boton = document.createElement("button");
      boton.type = "button";
      boton.className = "area__boton";
      boton.setAttribute("aria-controls", cuerpo.id);
      while (cabeza.firstChild) boton.appendChild(cabeza.firstChild);
      var signo = document.createElement("span");
      signo.className = "area__signo";
      signo.setAttribute("aria-hidden", "true");
      boton.appendChild(signo);
      cabeza.appendChild(boton);
      area.classList.add("area--viva");

      var p = {
        area: area, boton: boton, cuerpo: cuerpo, signo: signo,
        nombre: normal(area.querySelector(".area__nombre").textContent),
        grupos: Array.prototype.map.call(area.querySelectorAll(".grupo"), function (li) {
          return { li: li, nombre: normal(li.querySelector(".grupo__nombre").textContent) };
        })
      };
      boton.addEventListener("click", function () {
        var abiertaYa = boton.getAttribute("aria-expanded") === "true";
        // Buscando, cada área se abre y se cierra por su cuenta.
        // Al cerrarse el área abierta de más arriba, esta subiría y se
        // saldría de la pantalla: se deja la cabecera donde se pinchó.
        var antes = boton.getBoundingClientRect().top;
        if (buscando()) poner(p, !abiertaYa);
        else abrirSolo(abiertaYa ? null : p);
        var corrido = boton.getBoundingClientRect().top - antes;
        if (Math.abs(corrido) > 1) window.scrollBy({ top: corrido, behavior: "instant" });
      });
      return p;
    });

    function poner(p, si) {
      p.boton.setAttribute("aria-expanded", si ? "true" : "false");
      p.signo.textContent = si ? "\u2212" : "+";
      p.cuerpo.hidden = !si;
      p.area.classList.toggle("area--abierta", si);
    }
    function abrirSolo(p) {
      abierta = p;
      piezas.forEach(function (q) { poner(q, q === p); });
    }
    function buscando() { return !!(campo && normal(campo.value)); }

    function irAlAncla() {
      var id = decodeURIComponent(location.hash.slice(1));
      if (ALIAS[id]) id = ALIAS[id];
      var destino = id && document.getElementById(id);
      var area = destino && destino.closest(".area");
      if (!area) return false;
      if (campo && campo.value) { campo.value = ""; filtrar(); }
      abrirSolo(piezas.filter(function (q) { return q.area === area; })[0]);
      requestAnimationFrame(function () { destino.scrollIntoView({ block: "start" }); });
      return true;
    }

    if (!irAlAncla()) abrirSolo(piezas[0]);
    window.addEventListener("hashchange", irAlAncla);

    if (!campo) return;
    campo.closest(".buscador").hidden = false;
    campo.addEventListener("input", filtrar);

    function filtrar() {
      var q = normal(campo.value);
      if (!q) {
        piezas.forEach(function (p) {
          p.area.hidden = false;
          p.grupos.forEach(function (g) { g.li.hidden = false; });
        });
        resultado.hidden = true;
        resultado.textContent = "";
        abrirSolo(abierta);
        return;
      }
      var total = 0;
      piezas.forEach(function (p) {
        var todos = p.nombre.indexOf(q) >= 0;
        var n = 0;
        p.grupos.forEach(function (g) {
          var si = todos || g.nombre.indexOf(q) >= 0;
          g.li.hidden = !si;
          if (si) n++;
        });
        p.area.hidden = n === 0;
        poner(p, n > 0);
        total += n;
      });
      var buscado = "«" + campo.value.trim() + "»";
      resultado.hidden = false;
      resultado.textContent = total
        ? (total === 1 ? "1 grupo" : total + " grupos") + " con " + buscado + "."
        : "No encontramos ningún grupo con " + buscado + ". Prueba con otra palabra o escríbenos.";
    }
  }

  /* ------------------------------------------------------------------------
     3. Certificados
     El formulario va en tres bloques. Sin JavaScript se ve entero y lo
     valida el navegador; con JavaScript:
       · «En otra parroquia» esconde todo lo demás, porque ese certificado
         no se pide aquí, y deshabilita sus campos para que no se envíen;
       · la fecha del sacramento se pide exacta o solo el año;
       · cada error se escribe junto a su campo, dice cómo corregirlo y va
         enlazado con aria-describedby; el foco va al primero;
       · el envío lleva un número de solicitud, que va en el asunto del
         correo y en la confirmación;
       · si el envío falla, los datos se quedan y se ofrece el correo.
     ------------------------------------------------------------------------ */
  function iniciarCertificados() {
    var form = document.getElementById("form-certificado");
    var exito = document.getElementById("certificado-enviado");
    if (!form || !exito) return;

    form.noValidate = true;
    var aviso = form.querySelector(".formulario__aviso");
    var boton = form.querySelector("button[type=submit]");
    var numero = null;   // se conserva entre reintentos de un mismo envío
    var intentado = false;

    function campo(nombre) { return form.elements[nombre]; }
    function elegido(nombre) {
      var r = form.querySelector("input[name='" + nombre + "']:checked");
      return r ? r.value : "";
    }

    /* Lo que se ve según lo elegido. Lo escondido se deshabilita: así no
       viaja en el correo ni lo pide la validación. */
    function actualizar() {
      var otra = elegido("sacramento_lugar") === "En otra parroquia";
      var exacta = elegido("sacramento_fecha_tipo") === "Fecha exacta";
      function poner(el, ver) {
        el.hidden = !ver;
        Array.prototype.forEach.call(el.querySelectorAll("input, select, textarea, button"), function (c) {
          c.disabled = !ver;
        });
      }
      Array.prototype.forEach.call(form.querySelectorAll("[data-lugar='parroquia']"), function (el) { poner(el, !otra); });
      Array.prototype.forEach.call(form.querySelectorAll("[data-lugar='otra']"), function (el) { el.hidden = !otra; });
      Array.prototype.forEach.call(form.querySelectorAll("[data-sigue]"), function (el) { poner(el, !otra); });
      if (!otra) {
        poner(form.querySelector("[data-fecha='exacta']"), exacta);
        poner(form.querySelector("[data-fecha='aprox']"), !exacta);
      }
      if (otra && aviso) aviso.hidden = true;
    }

    /* --- Errores -------------------------------------------------------- */
    function contenedor(el) {
      return el.closest(".opciones, .privacidad, .campo");
    }
    function limpiar(cont) {
      if (!cont) return;
      cont.classList.remove("campo--error");
      var p = cont.querySelector(".campo__error");
      if (p) p.parentNode.removeChild(p);
      Array.prototype.forEach.call(cont.querySelectorAll("[aria-invalid]"), function (c) {
        c.removeAttribute("aria-invalid");
        var ids = (c.getAttribute("aria-describedby") || "").split(" ").filter(function (x) {
          return x && x.indexOf("error-") !== 0;
        });
        if (ids.length) c.setAttribute("aria-describedby", ids.join(" "));
        else c.removeAttribute("aria-describedby");
      });
    }
    function marcar(el, texto) {
      var cont = contenedor(el);
      limpiar(cont);
      var id = "error-" + (el.name || el.id);
      var p = document.createElement("p");
      p.className = "campo__error";
      p.id = id;
      p.textContent = texto;
      cont.classList.add("campo--error");
      cont.appendChild(p);
      // En un grupo de botones el error se le anuncia a cada opción.
      var objetivos = cont.classList.contains("opciones")
        ? cont.querySelectorAll("input") : [el];
      Array.prototype.forEach.call(objetivos, function (c) {
        c.setAttribute("aria-invalid", "true");
        var antes = c.getAttribute("aria-describedby");
        c.setAttribute("aria-describedby", (antes ? antes + " " : "") + id);
      });
    }

    function rutValido(valor) {
      var limpio = valor.replace(/[^0-9kK]/g, "").toUpperCase();
      if (limpio.length < 2) return false;
      var cuerpo = limpio.slice(0, -1), dv = limpio.slice(-1);
      if (!/^\d+$/.test(cuerpo)) return false;
      var suma = 0, mult = 2;
      for (var i = cuerpo.length - 1; i >= 0; i--) {
        suma += parseInt(cuerpo.charAt(i), 10) * mult;
        mult = mult === 7 ? 2 : mult + 1;
      }
      var r = 11 - (suma % 11);
      var esperado = r === 11 ? "0" : r === 10 ? "K" : String(r);
      return dv === esperado;
    }
    function errorRut(valor, obligatorio) {
      if (!valor.trim()) return obligatorio ? "Escribe tu RUT, con guion y dígito verificador." : "";
      if (!/^[0-9.\s]+-?[0-9kK]$/.test(valor.trim())) return "Revisa el RUT: escríbelo con su dígito verificador, por ejemplo 12.345.678-9.";
      return rutValido(valor) ? "" : "Revisa el RUT: el dígito verificador no coincide.";
    }
    function errorCorreo(valor) {
      var v = valor.trim();
      if (!v) return "Escribe tu correo: ahí te responderá Secretaría.";
      if (/\s/.test(v)) return "Revisa el correo: no puede llevar espacios.";
      if (v.indexOf("@") < 1) return "Revisa el correo: falta la arroba (@) o lo que va antes de ella.";
      var dominio = v.split("@").pop();
      if (!dominio || dominio.indexOf(".") < 1 || /\.$/.test(dominio)) return "Revisa el correo: falta el dominio (por ejemplo, @gmail.com).";
      return "";
    }
    function hoy() { return ahoraChile().fecha; }

    /* Cada regla devuelve [campo, mensaje] o nada. Van en el orden de la
       página, para que el foco caiga en el primero de arriba. */
    function revisar() {
      var errores = [];
      function si(el, texto) { if (texto && el && !el.disabled) errores.push([el, texto]); }
      var primero = function (nombre) { return form.querySelector("input[name='" + nombre + "']"); };

      si(primero("tipo_certificado"), elegido("tipo_certificado") ? "" : "Elige qué certificado necesitas.");
      si(campo("sacramento_templo"), campo("sacramento_templo").value ? "" : "Elige el templo donde se celebró.");
      si(campo("sacramento_nombre"), campo("sacramento_nombre").value.trim() ? "" : "Escribe el nombre completo de quien recibió el sacramento.");
      si(campo("sacramento_rut"), errorRut(campo("sacramento_rut").value, false));
      var nac = campo("sacramento_nacimiento").value;
      si(campo("sacramento_nacimiento"), nac && nac > hoy() ? "La fecha de nacimiento no puede ser posterior a hoy." : "");
      var fecha = campo("sacramento_fecha").value;
      si(campo("sacramento_fecha"), !fecha ? "Elige la fecha del sacramento, o marca «Solo sé el año aproximado»."
        : fecha > hoy() ? "La fecha del sacramento no puede ser posterior a hoy." : "");
      var anio = campo("sacramento_anio").value.trim();
      var anioHoy = parseInt(hoy().slice(0, 4), 10);
      si(campo("sacramento_anio"), !/^\d{4}$/.test(anio) ? "Escribe el año con cuatro cifras, por ejemplo 1998."
        : (+anio < 1900 || +anio > anioHoy) ? "Revisa el año: tiene que estar entre 1900 y " + anioHoy + "." : "");
      si(campo("solicitante_nombre"), campo("solicitante_nombre").value.trim() ? "" : "Escribe tu nombre completo.");
      si(campo("solicitante_rut"), errorRut(campo("solicitante_rut").value, true));
      var tel = campo("solicitante_telefono").value.replace(/\D/g, "");
      si(campo("solicitante_telefono"), !tel ? "Escribe un teléfono, por si Secretaría necesita llamarte."
        : tel.length < 8 ? "Revisa el teléfono: faltan dígitos." : "");
      si(campo("solicitante_correo"), errorCorreo(campo("solicitante_correo").value));
      si(campo("autorizacion"), campo("autorizacion").checked ? "" : "Marca la autorización: sin ella no podemos gestionar la solicitud.");
      return errores;
    }

    function pintar(errores) {
      Array.prototype.forEach.call(form.querySelectorAll(".campo--error"), limpiar);
      errores.forEach(function (e) { marcar(e[0], e[1]); });
    }

    // Después del primer intento, cada campo se vuelve a revisar al cambiar.
    form.addEventListener("change", function (e) {
      if (e.target.name === "sacramento_lugar" || e.target.name === "sacramento_fecha_tipo") actualizar();
      if (intentado) pintar(revisar());
    });
    form.addEventListener("input", function (e) {
      if (!intentado) return;
      var cont = contenedor(e.target);
      if (cont && cont.classList.contains("campo--error")) {
        var sigue = revisar().filter(function (x) { return contenedor(x[0]) === cont; })[0];
        if (!sigue) limpiar(cont);
      }
    });

    /* --- Número de solicitud -------------------------------------------
       C-AAAAMMDD-HHMMSS, con la hora de La Serena. Lo arma el sitio hasta
       que Secretaría diga qué formato usa; los segundos evitan que dos
       solicitudes del mismo minuto lleven el mismo número. */
    function nuevoNumero() {
      var a = ahoraChile();
      return "C-" + a.fecha.replace(/-/g, "") + "-" + a.hora.replace(":", "") + dos(new Date().getSeconds());
    }

    function mostrarAviso(html) {
      if (!aviso) return;
      aviso.innerHTML = html;
      aviso.hidden = false;
      aviso.focus();
    }
    var CORREO = '<a href="mailto:secretariaplourdes@gmail.com">secretariaplourdes@<wbr>gmail.com</a>';

    function mostrarExito() {
      var correo = campo("solicitante_correo").value.trim();
      exito.querySelector("[data-exito='tipo']").textContent = elegido("tipo_certificado");
      exito.querySelector("[data-exito='numero']").textContent = numero;
      exito.querySelector("[data-exito='correo']").textContent = correo;
      exito.querySelector("[data-exito='copia']").hidden = !COPIA_AL_SOLICITANTE;
      form.hidden = true;
      exito.hidden = false;
      var titulo = document.getElementById("exito-titulo");
      exito.scrollIntoView({ block: "start" });
      enfocarPronto(titulo || exito);
    }

    exito.querySelector("[data-otra-solicitud]").addEventListener("click", function () {
      form.reset();
      pintar([]);
      intentado = false;
      numero = null;
      if (aviso) aviso.hidden = true;
      if (boton) { boton.disabled = false; boton.textContent = "Enviar solicitud"; }
      actualizar();
      exito.hidden = true;
      form.hidden = false;
      form.scrollIntoView({ block: "start" });
      enfocarPronto(form.querySelector("input[name='tipo_certificado']"));
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (elegido("sacramento_lugar") === "En otra parroquia") return;

      intentado = true;
      var errores = revisar();
      pintar(errores);
      if (errores.length) {
        if (aviso) aviso.hidden = true;
        errores[0][0].focus();
        return;
      }

      if (!ENDPOINT_CERTIFICADOS) {
        mostrarAviso("El formulario todavía no está conectado al correo de la Secretaría. " +
          "Mientras tanto, escribe a " + CORREO + " o llama al +56 9 9280 3442.");
        return;
      }

      numero = numero || nuevoNumero();
      var correo = campo("solicitante_correo").value.trim();
      campo("numero_solicitud").value = numero;
      campo("_replyto").value = correo;
      campo("_subject").value = elegido("tipo_certificado") + " · " + numero;
      var datos = new FormData(form);
      if (COPIA_AL_SOLICITANTE) datos.append("_cc", correo);

      if (aviso) aviso.hidden = true;
      if (boton) { boton.disabled = true; boton.textContent = "Enviando…"; }

      fetch(ENDPOINT_CERTIFICADOS, {
        method: "POST",
        body: datos,
        headers: { Accept: "application/json" }
      })
        .then(function (r) {
          /* **No basta con que la respuesta sea 200.** FormSubmit contesta
             con éxito HTTP aunque la casilla no esté activada todavía, y en
             ese caso devuelve success:"false" con el motivo. Sin leer el
             cuerpo, la página diría «Recibimos tu solicitud» y no habría
             llegado nada: el peor fallo posible en un formulario. */
          return r.json()
            .catch(function () { return {}; })
            .then(function (j) { return { ok: r.ok, datos: j }; });
        })
        .then(function (res) {
          if (!res.ok) throw new Error("http");
          if (res.datos && String(res.datos.success) === "false") {
            throw new Error(res.datos.message || "servicio");
          }
          if (boton) { boton.disabled = false; boton.textContent = "Enviar solicitud"; }
          mostrarExito();
        })
        .catch(function () {
          if (boton) { boton.disabled = false; boton.textContent = "Enviar solicitud"; }
          mostrarAviso("No pudimos enviar tu solicitud. Tus datos siguen aquí: intenta de nuevo o escribe a " + CORREO + ".");
        });
    });

    actualizar();
  }

  /* ------------------------------------------------------------------------
     4. Menú fijo
     En páginas de casi 5.000px la navegación tiene que seguir a mano. El menú
     queda pegado arriba por CSS; aquí solo se le avisa cuándo se despegó, para
     que gane la sombra que lo separa del contenido.
     ------------------------------------------------------------------------ */
  function iniciarMenuFijo() {
    var menu = document.querySelector(".menu");
    if (!menu || !("IntersectionObserver" in window)) return;
    var testigo = document.createElement("div");
    testigo.setAttribute("aria-hidden", "true");
    testigo.style.cssText = "position:absolute;top:0;height:1px;width:1px";
    menu.parentNode.insertBefore(testigo, menu);
    new IntersectionObserver(function (e) {
      menu.classList.toggle("menu--fijo", !e[0].isIntersecting);
    }).observe(testigo);
  }

  /* Cuánto alto le queda al desplegable antes del borde de abajo.
     El panel cuelga del menú, que va fijo, así que arriba del todo —con la
     barra, la marca y la fila del menú por encima— puede no caber: en una
     tableta en horizontal se salían las dos últimas capillas y no había
     manera de alcanzarlas, porque desplazar la página no mueve el panel.
     Se mide la fila del menú y se escribe el sobrante en --panel-alto; el
     CSS hace el resto con overflow-y. Se recalcula al desplazar y al cambiar
     el tamaño, que es cuando la fila cambia de sitio. */
  function iniciarMenuAlto() {
    var fila = document.querySelector(".menu");
    if (!fila) return;
    var pendiente = false;
    function medir() {
      pendiente = false;
      var queda = window.innerHeight - fila.getBoundingClientRect().bottom - 16;
      // Nunca menos de 240: un panel de dos renglones no sirve de nada.
      document.documentElement.style.setProperty("--panel-alto", Math.max(240, queda) + "px");
    }
    function pedir() {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(medir);
    }
    medir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
  }

  /* ------------------------------------------------------------------------
     5. Aparición al entrar en pantalla
     Se marcan las secciones y las tarjetas, nunca el texto corrido: lo que se
     está leyendo no debe moverse. Si el visitante pidió menos animación, el
     CSS ya no aplica la transición y esto queda en nada.
     ------------------------------------------------------------------------ */
  function iniciarRevelado() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var piezas = document.querySelectorAll(
      ".aviso-inicio, .ficha, .templo, .sacerdote, .area, .paso, .capilla, .comunidad-inicio"
    );
    if (!piezas.length) return;
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("revelar--visible");
        obs.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    piezas.forEach(function (el, i) {
      el.classList.add("revelar");
      el.style.transitionDelay = (Math.min(i % 3, 2) * 70) + "ms";
      // Lo que ya está a la vista al cargar no se esconde ni un instante.
      if (el.getBoundingClientRect().top < window.innerHeight * 1.1) {
        el.classList.add("revelar--visible");
      } else {
        obs.observe(el);
      }
    });

    // Red de seguridad: si por lo que sea el observador no llegara a disparar,
    // a los dos segundos y medio se muestra todo igual. Una animación que no
    // ocurre es un detalle; contenido que no aparece es la página rota.
    setTimeout(function () {
      piezas.forEach(function (el) { el.classList.add("revelar--visible"); });
    }, 2500);
  }

  /* ------------------------------------------------------------------------
     6. Visor de fotografías
     Cualquier <img class="ampliable"> se abre en grande. El alt de la imagen
     sirve de pie, así que no hay que escribir el texto dos veces. Se cierra con
     Escape, con el botón o pinchando fuera, y devuelve el foco a la foto.
     ------------------------------------------------------------------------ */
  function iniciarVisor() {
    var fotos = document.querySelectorAll("img.ampliable");
    if (!fotos.length) return;

    var visor = document.createElement("div");
    visor.className = "visor";
    visor.setAttribute("role", "dialog");
    visor.setAttribute("aria-modal", "true");
    visor.setAttribute("aria-label", "Fotografía ampliada");
    visor.innerHTML =
      '<button class="visor__cerrar" type="button" aria-label="Cerrar">' +
      '<i class="ico" aria-hidden="true"><svg><use href="#i-x"></use></svg></i></button>' +
      '<figure class="visor__figura"><img class="visor__imagen" alt="">' +
      '<figcaption class="visor__pie"></figcaption></figure>';
    document.body.appendChild(visor);

    var img = visor.querySelector(".visor__imagen");
    var pie = visor.querySelector(".visor__pie");
    var cerrar = visor.querySelector(".visor__cerrar");
    var origen = null;

    function abrir(foto) {
      origen = foto;
      /* El src es siempre la versión grande; currentSrc puede ser la del
         teléfono. data-grande, si lo hay, manda otra imagen entera: el afiche
         vertical de un aviso cuya pieza 2:1 es solo un arreglo. */
      img.src = foto.getAttribute("data-grande") || foto.src;
      img.alt = foto.alt || "";
      pie.textContent = foto.alt || "";
      pie.hidden = !foto.alt;
      visor.classList.add("visor--abierto");
      fondoQuieto(true);
      // El foco va dos cuadros después. En el mismo tick la ventana sigue en
      // visibility:hidden y el navegador ignora el focus(), así que el teclado
      // se quedaba detrás del diálogo; y con un solo cuadro fallaba la primera
      // vez, porque hasta entonces no se había pintado nunca.
      enfocarPronto(cerrar);
    }
    function ocultar() {
      visor.classList.remove("visor--abierto");
      fondoQuieto(false);
      if (origen) { origen.focus(); origen = null; }
    }

    fotos.forEach(function (foto) {
      foto.setAttribute("tabindex", "0");
      foto.setAttribute("role", "button");
      if (!foto.getAttribute("aria-label")) {
        foto.setAttribute("aria-label", "Ampliar: " + (foto.alt || "fotografía"));
      }
      foto.addEventListener("click", function () { abrir(foto); });
      foto.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(foto); }
      });
    });
    cerrar.addEventListener("click", ocultar);
    visor.addEventListener("click", function (e) { if (e.target === visor) ocultar(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && visor.classList.contains("visor--abierto")) ocultar();
    });
  }


  /* ------------------------------------------------------------------------
     Videos de la portada. Cada tarjeta es un enlace al video (la red de
     seguridad: sin JavaScript se abre en Instagram o en Drive). Con
     JavaScript, el reproductor se abre aquí mismo, en un visor como el de
     las fotos. El iframe se crea al abrir y se borra al cerrar, así que
     mientras nadie toca un video no se baja nada de Instagram, y al cerrar
     el video deja de sonar.
       data-reel="CÓDIGO"   reel de Instagram (instagram.com/reel/CÓDIGO/)
       data-drive="ID"      archivo de Google Drive compartido con
                            «Cualquier persona con el enlace»
                            (drive.google.com/file/d/ID/view)
     ------------------------------------------------------------------------ */
  function iniciarVideos() {
    var tarjetas = document.querySelectorAll(".video[data-reel], .video[data-drive]");
    if (!tarjetas.length) return;

    var visor = document.createElement("div");
    visor.className = "visor visor--reproductor";
    visor.setAttribute("role", "dialog");
    visor.setAttribute("aria-modal", "true");
    visor.innerHTML =
      '<button class="visor__cerrar" type="button" aria-label="Cerrar el video">' +
      '<i class="ico" aria-hidden="true"><svg><use href="#i-x"></use></svg></i></button>' +
      '<div class="visor__video"></div>';
    document.body.appendChild(visor);

    var caja = visor.querySelector(".visor__video");
    var cerrar = visor.querySelector(".visor__cerrar");
    var origen = null;
    var marco = null;

    function abrir(tarjeta) {
      var reel = tarjeta.getAttribute("data-reel");
      var drive = tarjeta.getAttribute("data-drive");
      var titulo = (tarjeta.querySelector(".video__titulo") || tarjeta).textContent.trim();
      origen = tarjeta;
      marco = document.createElement("iframe");
      marco.title = "Video: " + titulo;
      marco.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
      marco.setAttribute("allowfullscreen", "");
      if (reel) {
        marco.src = "https://www.instagram.com/reel/" + encodeURIComponent(reel) + "/embed/";
        // Alto provisional, medido con el reproductor de Instagram a 400px
        // de ancho; en cuanto carga, avisa su alto exacto (abajo).
        marco.style.height = "706px";
      } else {
        marco.src = "https://drive.google.com/file/d/" + encodeURIComponent(drive) + "/preview";
      }
      caja.classList.toggle("visor__video--drive", !reel);
      caja.innerHTML = "";
      caja.appendChild(marco);
      visor.setAttribute("aria-label", "Video: " + titulo);
      visor.classList.add("visor--abierto");
      fondoQuieto(true);
      enfocarPronto(cerrar);
    }
    function ocultar() {
      visor.classList.remove("visor--abierto");
      fondoQuieto(false);
      caja.innerHTML = "";
      marco = null;
      if (origen) { origen.focus(); origen = null; }
    }

    tarjetas.forEach(function (tarjeta) {
      tarjeta.addEventListener("click", function (e) {
        // Ctrl o Cmd + clic: que se abra en Instagram, como pide quien lo hace.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        abrir(tarjeta);
      });
    });
    cerrar.addEventListener("click", ocultar);
    visor.addEventListener("click", function (e) { if (e.target === visor) ocultar(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && visor.classList.contains("visor--abierto")) ocultar();
    });

    // El reproductor de Instagram manda su alto con postMessage: el mismo
    // aviso que usa el código oficial de Instagram para acomodar el iframe.
    window.addEventListener("message", function (e) {
      if (!marco || e.source !== marco.contentWindow || e.origin !== "https://www.instagram.com") return;
      var datos;
      try { datos = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (err) { return; }
      if (datos && datos.type === "MEASURE" && datos.details && datos.details.height > 0) {
        marco.style.height = Math.ceil(datos.details.height) + "px";
      }
    });
  }


  /* ------------------------------------------------------------------------
     7. Calendario del mes
     **La lista <ol class="agenda" data-mes="AAAA-MM"> es el registro de
     todo el sitio y aquí no se copia: se reordena en su sitio.** Cada
     actividad se mueve dentro de su semana —I, II, III y IV de Adviento,
     Octava de Navidad, o «semana del … al …» en los demás meses—, y se viste
     de ficha si es de la parroquia o lleva un cambio de horario, o de fila
     liviana si es una fiesta de la Iglesia. Siguen siendo descendientes de
     la lista, así que la barra y la portada la siguen leyendo igual.

     Encima, desde la misma lista: lo próximo, los cambios del mes, los
     filtros y, al costado, el mes de un vistazo. Todo eso nace con hidden;
     si esta función no corre, el mes se lee entero como lista.

     Lo que ya pasó se esconde y se resume en una línea al final, con un
     botón para volver a verlo. Un enlace compartido a algo pasado lo abre
     igual: se busca por el id y se enseña.
     ------------------------------------------------------------------------ */
  var DIAS_CORTOS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  var DIAS_LARGOS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
               "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  function iniciarCalendario() {
    var agenda = document.querySelector(".agenda[data-mes]");
    if (!agenda) return;

    var mes = agenda.getAttribute("data-mes") || "";
    var partes = mes.split("-");
    if (partes.length !== 2) return;
    var anio = parseInt(partes[0], 10);
    var numMes = parseInt(partes[1], 10) - 1;
    if (isNaN(anio) || isNaN(numMes) || numMes < 0 || numMes > 11) return;

    /* El calendario va del día 1 al último del mes, salvo que data-desde
       mande empezar antes: el Adviento arranca el 29 de noviembre. data-desde
       solo tira hacia atrás; el final lo fija siempre data-mes. */
    var primero = anio + "-" + dos(numMes + 1) + "-01";
    var inicio = primero;
    var desde = agenda.getAttribute("data-desde") || "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(desde) && desde < primero) inicio = desde;
    var ultimo = anio + "-" + dos(numMes + 1) + "-" + dos(new Date(anio, numMes + 1, 0).getDate());

    /* data-hasta alarga el calendario hasta el final de otro mes (AAAA-MM):
       a fin de mes se ve también el siguiente. La lista de meses sirve al mes
       de un vistazo, que tiene uno por mes, y a los textos. */
    var meses = [{ anio: anio, mes: numMes }];
    var hasta = (agenda.getAttribute("data-hasta") || "").split("-");
    if (hasta.length === 2) {
      var hAnio = parseInt(hasta[0], 10), hMes = parseInt(hasta[1], 10) - 1;
      var tope = hAnio * 12 + hMes;
      for (var m = anio * 12 + numMes + 1; m <= tope && meses.length < 3; m++) {
        meses.push({ anio: Math.floor(m / 12), mes: m % 12 });
      }
      var fin = meses[meses.length - 1];
      ultimo = fin.anio + "-" + dos(fin.mes + 1) + "-" + dos(new Date(fin.anio, fin.mes + 1, 0).getDate());
    }
    var nombreMeses = meses.map(function (x) { return MESES[x.mes]; }).join(" y ");

    var ahora = ahoraChile();
    var lista = entradasDe(agenda);
    var porId = {};
    lista.forEach(function (e) { porId[e.id] = e; });

    /* --- Leer las actividades y ordenarlas por fecha y hora --------------- */
    var actos = [];
    Array.prototype.forEach.call(agenda.querySelectorAll(".actividad"), function (li, i) {
      var fecha = li.getAttribute("data-fecha") || "";
      var t = fecha.split("-");
      if (t.length !== 3) return;
      var hora = texto(li, ".actividad__hora");
      actos.push({
        nodo: li,
        fecha: fecha,
        dia: parseInt(t[2], 10),
        anio: parseInt(t[0], 10),
        mes: parseInt(t[1], 10) - 1,
        hora: hora,
        orden: (hora.match(/\d{1,2}:\d{2}/) || ["99:99"])[0],
        titulo: texto(li, ".actividad__titulo"),
        lugar: texto(li, ".actividad__lugar"),
        detalle: texto(li, ".actividad__texto"),
        tipo: li.getAttribute("data-tipo") || "",
        estado: li.getAttribute("data-estado") || "",
        /* Los nodos, además del texto: el lugar y el detalle pueden traer
           enlaces —el nombre de cada templo lleva a su ficha—, y la ventana
           los copia tal cual en vez de aplanarlos a texto. */
        nodoLugar: li.querySelector(".actividad__lugar"),
        nodoTexto: li.querySelector(".actividad__texto"),
        nodoNota: li.querySelector(".actividad__nota"),
        nodoTemplos: li.querySelector(".actividad__templos"),
        registro: porId[li.id] || null,
        indice: i
      });
    });
    actos.sort(function (a, b) {
      if (a.fecha !== b.fecha) return a.fecha < b.fecha ? -1 : 1;
      if (a.orden !== b.orden) return a.orden < b.orden ? -1 : 1;
      return a.indice - b.indice;
    });

    var ventana = crearVentana();

    /* --- Las semanas ------------------------------------------------------ */
    var semanas = semanasDe(inicio, ultimo);
    semanas.forEach(function (s) {
      var li = document.createElement("li");
      li.className = "agenda__semana";
      li.innerHTML = '<h2 class="agenda__titulo"><span>' + s.titulo + '</span> <span class="agenda__rango">' +
        s.rango + '</span></h2><ol class="agenda__dias"></ol>';
      agenda.appendChild(li);
      s.nodo = li;
      s.lista = li.querySelector(".agenda__dias");
    });
    actos.forEach(function (acto) {
      var s = semanas[0];
      semanas.forEach(function (x) { if (acto.fecha >= x.desde) s = x; });
      s.lista.appendChild(acto.nodo);
      acto.semana = s;
      vestir(acto);
    });
    agenda.classList.add("agenda--viva");

    /* --- Lo pasado, los filtros y los saltos ----------------------------- */
    actos.forEach(function (a) {
      a.pasada = a.registro ? !sigueEnPie(a.registro, ahora) : a.fecha < ahora.fecha;
    });
    var pasadas = actos.filter(function (a) { return a.pasada; });
    var verPasadas = false;
    var filtro = "todo";
    var senalada = null;

    var FILTROS = [["todo", meses.length > 1 ? "Todo" : "Todo el mes"], ["parroquia", "En la parroquia"],
                   ["liturgia", "Fiestas de la Iglesia"], ["cambios", "Cambios de horario"]];
    var cajaFiltros = document.querySelector(".filtros");
    var botonesFiltro = [];
    if (cajaFiltros) {
      FILTROS.forEach(function (f) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "filtro";
        b.textContent = f[1];
        b.addEventListener("click", function () { filtro = f[0]; pintarFiltro(); });
        cajaFiltros.appendChild(b);
        botonesFiltro.push([f[0], b]);
      });
      cajaFiltros.hidden = false;
    }

    function coincide(a) {
      if (filtro === "parroquia") return a.tipo === "parroquia";
      if (filtro === "liturgia") return a.tipo === "liturgia";
      if (filtro === "cambios") return !!a.estado;
      return true;
    }

    var vacio = document.querySelector(".agenda__vacio");
    var resumen = document.querySelector(".agenda__pasadas");

    function pintarFiltro() {
      botonesFiltro.forEach(function (x) { x[1].setAttribute("aria-pressed", x[0] === filtro ? "true" : "false"); });
      var alguna = false;
      actos.forEach(function (a) {
        var ver = coincide(a) && (!a.pasada || verPasadas || a === senalada);
        a.nodo.hidden = !ver;
        if (ver) alguna = true;
      });
      semanas.forEach(function (s) {
        s.nodo.hidden = !s.lista.querySelector(".actividad:not([hidden])");
      });
      if (vacio) {
        vacio.textContent = "No quedan actividades con este filtro en " + nombreMeses + ".";
        vacio.hidden = alguna;
      }
      pintarResumen();
    }

    function pintarResumen() {
      if (!resumen) return;
      var lasDelFiltro = pasadas.filter(coincide);
      if (!lasDelFiltro.length) { resumen.hidden = true; return; }
      var nombres = lasDelFiltro.map(function (a) {
        var d = fechaDe(a.fecha);
        return a.titulo + " (" + DIAS_BREVES[(d.getDay() + 6) % 7] + " " + a.dia + " " + MESES_BREVES[a.mes] + ")";
      });
      var frase = nombres.length > 4
        ? nombres.slice(0, 3).join(" · ") + " y " + (nombres.length - 3) + " más"
        : nombres.join(" · ");
      resumen.innerHTML = "<strong>Ya pasaron:</strong> " + escapar(frase) + ' <button type="button" class="agenda__ver-pasadas">' +
        (verPasadas ? "Esconderlas" : "Volver a verlas") + "</button>";
      resumen.hidden = false;
      resumen.querySelector("button").addEventListener("click", function () {
        verPasadas = !verPasadas;
        pintarFiltro();
      });
    }

    /* Saltar a una actividad: desde un enlace compartido, desde la barra,
       desde la portada o desde el mes de un vistazo. Si el filtro la
       esconde, se vuelve a «Todo el mes»; si ya pasó, se enseña igual. */
    function irA(id, enfocar) {
      var acto = null;
      actos.forEach(function (a) { if (a.nodo.id === id) acto = a; });
      if (!acto) return false;
      if (!coincide(acto)) filtro = "todo";
      if (senalada) senalada.nodo.classList.remove("actividad--senalada");
      senalada = acto;
      acto.nodo.classList.add("actividad--senalada");
      pintarFiltro();
      acto.nodo.setAttribute("tabindex", "-1");
      acto.nodo.scrollIntoView({ block: "start" });
      if (enfocar !== false) acto.nodo.focus({ preventScroll: true });
      return true;
    }
    function desdeDireccion() {
      if (location.hash.length > 1) irA(decodeURIComponent(location.hash.slice(1)));
    }
    window.addEventListener("hashchange", desdeDireccion);
    /* Un mismo enlace pinchado dos veces no cambia la dirección y no avisa:
       los enlaces internos a una actividad saltan también al pincharlos. */
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href").length < 2) return;
      var id = decodeURIComponent(a.getAttribute("href").slice(1));
      if (location.hash === "#" + id && irA(id)) ev.preventDefault();
    });

    pintarFiltro();

    /* --- Lo de arriba, desde el mismo registro --------------------------- */
    pintarProximo(document.querySelector(".proximo"), lista, ahora);
    pintarCambiosMes(document.querySelector(".cambios-mes"), lista, ahora);
    pintarVistazo(document.querySelector(".vistazo"), actos, meses, ahora);

    desdeDireccion();

    /* --- Cada actividad ---------------------------------------------------- */
    function vestir(acto) {
      var li = acto.nodo;
      var ficha = acto.tipo === "parroquia" || !!acto.estado;
      var d = fechaDe(acto.fecha);
      var dsem = DIAS_BREVES[(d.getDay() + 6) % 7];
      var esHoy = acto.fecha === ahora.fecha;
      li.classList.add(ficha ? "actividad--ficha" : "actividad--liturgia");
      if (esHoy) li.classList.add("actividad--hoy");

      var fecha = document.createElement("p");
      fecha.className = "actividad__fecha";
      fecha.innerHTML = (esHoy ? '<span class="actividad__hoy">Hoy</span>' : "") +
        '<span class="actividad__dsem">' + dsem + "</span>" +
        '<span class="actividad__num">' + acto.dia + "</span>" +
        '<span class="actividad__mes">' + MESES_BREVES[acto.mes] + "</span>";

      var cuerpo = document.createElement("div");
      cuerpo.className = "actividad__cuerpo";
      while (li.firstChild) cuerpo.appendChild(li.firstChild);
      li.appendChild(fecha);
      li.appendChild(cuerpo);

      if (!ficha) return;

      var rotulo = ROTULO_ESTADO[acto.estado];
      if (rotulo) {
        var estados = document.createElement("p");
        estados.className = "actividad__estados";
        estados.innerHTML = '<span class="estado estado--' + acto.estado + '">' + rotulo + "</span>";
        cuerpo.insertBefore(estados, cuerpo.firstChild);
      }
      /* La hora y el lugar en una línea, debajo del título. */
      var titulo = cuerpo.querySelector(".actividad__titulo");
      var datos = document.createElement("div");
      datos.className = "actividad__datos";
      [".actividad__hora", ".actividad__lugar"].forEach(function (sel) {
        var el = cuerpo.querySelector(sel);
        if (el) datos.appendChild(el);
      });
      if (datos.firstChild && titulo) titulo.parentNode.insertBefore(datos, titulo.nextSibling);

      var acciones = document.createElement("p");
      acciones.className = "actividad__acciones";
      var e = acto.registro;
      if (acto.detalle) {
        var ver = document.createElement("button");
        ver.type = "button";
        ver.className = "actividad__accion";
        ver.textContent = "Ver detalle";
        ver.addEventListener("click", function () { ventana.abrir(acto, ver); });
        acciones.appendChild(ver);
      }
      /* Una suspendida no es algo a lo que se vaya: no se agrega al
         calendario de nadie. */
      if (e && acto.estado !== "suspendida") {
        var agregar = document.createElement("button");
        agregar.type = "button";
        agregar.className = "actividad__accion";
        agregar.textContent = "Agregar a mi calendario";
        agregar.addEventListener("click", function () { descargarIcs([e], e.id); });
        acciones.appendChild(agregar);
      }
      var compartirB = document.createElement("button");
      compartirB.type = "button";
      compartirB.className = "actividad__accion";
      compartirB.hidden = true;
      compartirB.textContent = "Compartir";
      compartirB.setAttribute("data-compartir", "calendario.html#" + li.id);
      compartirB.setAttribute("data-titulo", acto.titulo);
      compartirB.setAttribute("data-texto", dsem + " " + acto.dia + " " + MESES_BREVES[acto.mes] +
        (acto.registro && acto.registro.hora ? " · " + acto.registro.hora + " hrs." : ""));
      acciones.appendChild(compartirB);
      cuerpo.appendChild(acciones);
      activarCompartir(acciones);
    }

    function texto(li, sel) {
      var el = li.querySelector(sel);
      return el ? el.textContent.trim() : "";
    }
  }

  /* Las semanas van de domingo a sábado, como el año litúrgico. En
     diciembre se nombran por el Adviento: el IV domingo es el último antes
     del 25, y el I, tres semanas antes. La semana del 25 es «de Adviento y
     Navidad», y la siguiente, la Octava. Los demás meses llevan su rango. */
  function semanasDe(inicio, fin) {
    var semanas = [];
    var d = fechaDe(inicio);
    d.setDate(d.getDate() - d.getDay());
    var ORD = ["1ª", "2ª", "3ª", "4ª"];
    while (iso(d) <= fin) {
      /* El Adviento y la Navidad, del año de cada semana: con el calendario
         a caballo entre diciembre y enero, el año del final ya es otro. */
      var anio = d.getFullYear();
      var navidad = new Date(anio, 11, 25);
      var adv4 = new Date(anio, 11, 24);
      adv4.setDate(24 - adv4.getDay());
      var adv1 = new Date(adv4.getTime());
      adv1.setDate(adv1.getDate() - 21);
      var sab = new Date(d.getTime());
      sab.setDate(sab.getDate() + 6);
      var a = iso(d) < inicio ? fechaDe(inicio) : new Date(d.getTime());
      var b = iso(sab) > fin ? fechaDe(fin) : sab;
      var titulo;
      var n = Math.round((d - adv1) / 6048e5);
      if (n >= 0 && n < 4) titulo = ORD[n] + " semana de Adviento" + (sab >= navidad ? " y Navidad" : "");
      else if (d >= navidad && d <= new Date(anio, 11, 31)) titulo = "Octava de Navidad";
      /* Un trozo de un solo día —el domingo 31 de enero, al final— no es una
         semana: se nombra el día. */
      else if (a.getTime() === b.getTime()) titulo = DIAS_LARGOS[(a.getDay() + 6) % 7].charAt(0).toUpperCase() +
        DIAS_LARGOS[(a.getDay() + 6) % 7].slice(1) + " " + a.getDate() + " de " + MESES[a.getMonth()];
      else titulo = "Semana del " + a.getDate() + (a.getMonth() !== b.getMonth() ? " de " + MESES[a.getMonth()] : "") +
        " al " + b.getDate() + " de " + MESES[b.getMonth()];
      var rango = a.getTime() === b.getTime()
        ? a.getDate() + " " + MESES_BREVES[a.getMonth()]
        : a.getDate() + (a.getMonth() !== b.getMonth() ? " " + MESES_BREVES[a.getMonth()] : "") +
          " – " + b.getDate() + " " + MESES_BREVES[b.getMonth()];
      semanas.push({ desde: iso(d), titulo: titulo, rango: rango });
      d.setDate(d.getDate() + 7);
    }
    return semanas;
  }

  function iso(d) {
    return d.getFullYear() + "-" + dos(d.getMonth() + 1) + "-" + dos(d.getDate());
  }

  /* «Lo próximo»: la siguiente celebración de la parroquia que sigue en
     pie, en la banda de noche. El organizador sale del texto, de la frase
     que empieza por «Organiza»: el registro no tiene un campo para él. */
  function pintarProximo(caja, lista, ahora) {
    if (!caja) return;
    var e = lista.filter(function (x) { return x.tipo === "parroquia" && sigueEnPie(x, ahora); })[0];
    if (!e) return;
    var d = fechaDe(e.fecha);
    var hoy = e.fecha === ahora.fecha;
    var organiza = (/(Organiza[n]?\s[^.]+)\./.exec(e.texto || "") || [])[1];
    var dato = [];
    if (e.templos.length) dato.push(datoDe(e));
    else {
      if (e.horaTexto) dato.push("<strong>" + escapar(e.horaTexto) + "</strong>");
      if (e.lugar) dato.push(escapar(e.lugar));
    }
    if (organiza) dato.push(escapar(organiza));
    var url = "calendario.html#" + e.id;
    caja.innerHTML =
      '<p class="proximo__fecha">' + (hoy ? '<span class="proximo__hoy">Hoy</span>' : '<span>' + DIAS_BREVES[(d.getDay() + 6) % 7] + "</span>") +
        '<span class="proximo__num">' + d.getDate() + "</span>" +
        "<span>" + (hoy ? DIAS_BREVES[(d.getDay() + 6) % 7] : MESES_BREVES[d.getMonth()]) + "</span></p>" +
      '<div class="proximo__texto">' +
        '<p class="proximo__rotulo">Lo próximo</p>' +
        '<h2 class="proximo__titulo">' + escapar(e.titulo) + "</h2>" +
        (dato.length ? '<p class="proximo__dato">' + dato.join(" · ") + "</p>" : "") +
      "</div>" +
      '<p class="proximo__acciones">' +
        '<a class="boton boton--blanco" href="#' + escapar(e.id) + '">Ver detalle</a>' +
        '<button class="boton boton--linea-blanca" type="button" data-compartir="' + escapar(url) +
          '" data-titulo="' + escapar(e.titulo) + '" data-texto="' +
          escapar(DIAS_BREVES[(d.getDay() + 6) % 7] + " " + d.getDate() + " " + MESES_BREVES[d.getMonth()] +
          (e.hora ? " · " + e.hora + " hrs." : "")) + '" hidden>Compartir</button>' +
      "</p>";
    caja.hidden = false;
    activarCompartir(caja);
  }

  /* Los cambios del mes en tarjetas: la versión compacta de la caja de
     Horarios, con la misma selección y la misma agrupación. */
  function pintarCambiosMes(caja, lista, ahora) {
    if (!caja) return;
    var c = cambiosDelMes(lista, ahora);
    var tarjetas = c.grupos.map(function (g) {
      var e = g[0];
      var rotulo = ROTULO_ESTADO[e.estado];
      var que = (e.estado === "suspendida" && e.nota)
        ? e.nota.replace(/\.$/, "") + " · " + e.titulo
        : e.titulo + (e.templos.length ? " · por templo" : (e.horaTexto ? " · " + e.horaTexto : "")) +
          (e.lugar && !e.templos.length ? " · " + e.lugar : "");
      return '<li><a class="cambio-mes cambio-mes--' + e.estado + '" href="#' + escapar(e.id) + '">' +
        '<strong class="cambio-mes__fecha">' + fechaCambio(g) + "</strong>" +
        '<span class="cambio-mes__que">' + escapar(que) + "</span>" +
        (rotulo ? '<span class="estado estado--' + e.estado + '">' + rotulo + "</span>" : "") +
        "</a></li>";
    }).join("");
    caja.innerHTML =
      '<div class="cambios-mes__cabeza">' +
        '<h2 class="cambios-mes__titulo">Cambios de horario en ' + c.meses.join(" y ") + "</h2>" +
        '<a class="enlace-flecha" href="horarios.html#por-dia">Horario habitual por día <span aria-hidden="true">→</span></a>' +
      "</div>" +
      (tarjetas ? '<ul class="cambios-mes__lista">' + tarjetas + "</ul>"
                : '<p class="cambios__vacio">Este mes no hay cambios: rige el horario habitual.</p>');
    caja.hidden = false;
  }

  /* El mes de un vistazo: de lunes a domingo, hoy en oro, y un punto por
     día con algo. Azul, una celebración de la parroquia; celeste, una
     fiesta de la Iglesia; rojo, un horario cambiado o suspendido. Cada día
     con algo es un enlace a su primera actividad. */
  function pintarVistazo(caja, actos, meses, ahora) {
    if (!caja) return;
    /* Un mes por hoja. Con más de uno, dos flechas pasan de uno a otro, y
       se abre en el mes de hoy; las hojas que no se ven llevan hidden. */
    var abierto = 0;
    meses.forEach(function (m, i) {
      if (ahora.fecha.slice(0, 7) === m.anio + "-" + dos(m.mes + 1)) abierto = i;
    });
    var html = "";
    meses.forEach(function (m, i) {
      var nombre = MESES[m.mes].charAt(0).toUpperCase() + MESES[m.mes].slice(1);
      html += '<div class="vistazo__hoja"' + (i === abierto ? "" : " hidden") + '><div class="vistazo__cabeza">' +
        '<h2 class="vistazo__titulo">' + nombre + " de un vistazo</h2>";
      if (meses.length > 1) {
        html += '<div class="vistazo__flechas">' +
          flecha("anterior", meses[i - 1]) + flecha("siguiente", meses[i + 1]) + "</div>";
      }
      html += "</div>" + rejillaMes(actos, m.anio, m.mes, ahora) + "</div>";
    });
    html += '<ul class="vistazo__leyenda">' +
      '<li><span class="vistazo__punto vistazo__punto--parroquia"></span>Celebración en la parroquia o las capillas</li>' +
      '<li><span class="vistazo__punto vistazo__punto--liturgia"></span>Fiesta de la Iglesia</li>' +
      '<li><span class="vistazo__punto vistazo__punto--cambio"></span>Horario cambiado o suspendido</li></ul>';
    caja.innerHTML = html;
    caja.hidden = false;

    var hojas = caja.querySelectorAll(".vistazo__hoja");
    caja.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest(".vistazo__flecha");
      if (!b || b.disabled) return;
      var actual = Array.prototype.indexOf.call(hojas, b.closest(".vistazo__hoja"));
      var otra = actual + (b.getAttribute("data-paso") === "siguiente" ? 1 : -1);
      if (!hojas[otra]) return;
      hojas[actual].hidden = true;
      hojas[otra].hidden = false;
      /* El foco pasa a la misma flecha de la otra hoja, o a la que queda
         activa si esa no tiene a dónde ir. */
      var misma = hojas[otra].querySelector('.vistazo__flecha[data-paso="' + b.getAttribute("data-paso") + '"]');
      (misma && !misma.disabled ? misma : hojas[otra].querySelector(".vistazo__flecha:not([disabled])")).focus();
    });

    function flecha(paso, destino) {
      return '<button type="button" class="vistazo__flecha vistazo__flecha--' + paso + '" data-paso="' + paso + '"' +
        (destino ? ' aria-label="Ver ' + MESES[destino.mes] + '"' : ' aria-label="Mes ' + paso + '" disabled') +
        '><i class="ico" aria-hidden="true"><svg><use href="#i-caret-down"></use></svg></i></button>';
    }
  }

  function rejillaMes(actos, anio, numMes, ahora) {
    var porDia = {};
    actos.forEach(function (a) {
      if (a.anio !== anio || a.mes !== numMes) return;
      (porDia[a.dia] = porDia[a.dia] || []).push(a);
    });
    var html = '<div class="vistazo__rejilla">';
    ["L", "M", "M", "J", "V", "S", "D"].forEach(function (l, i) {
      html += '<span class="vistazo__rotulo" aria-hidden="true" title="' + DIAS_LARGOS[i] + '">' + l + "</span>";
    });
    var hueco = (new Date(anio, numMes, 1).getDay() + 6) % 7;
    for (var h = 0; h < hueco; h++) html += '<span class="vistazo__dia vistazo__dia--fuera" aria-hidden="true"></span>';
    var dias = new Date(anio, numMes + 1, 0).getDate();
    for (var n = 1; n <= dias; n++) {
      var f = anio + "-" + dos(numMes + 1) + "-" + dos(n);
      var hoy = f === ahora.fecha ? " vistazo__dia--hoy" : "";
      var del = porDia[n];
      if (!del) {
        html += '<span class="vistazo__dia' + hoy + '">' + n + "</span>";
        continue;
      }
      var rojo = del.some(function (a) { return a.estado === "suspendida" || a.estado === "horario-especial"; });
      var parroquia = del.some(function (a) { return a.tipo === "parroquia"; });
      var tipo = rojo ? "cambio" : parroquia ? "parroquia" : "liturgia";
      var etiqueta = n + " de " + MESES[numMes] + ": " + del.map(function (a) { return a.titulo; }).join(", ");
      html += '<a class="vistazo__dia vistazo__dia--con' + hoy + '" href="#' + escapar(del[0].nodo.id) +
        '" aria-label="' + escapar(etiqueta) + '">' + n + '<span class="vistazo__punto vistazo__punto--' + tipo + '"></span></a>';
    }
    return html + "</div>";
  }

  /* «Agregar a mi calendario»: un archivo .ics hecho con el registro, sin
     servidor. La hora se pasa a UTC con la zona de La Serena, así que el
     teléfono del visitante la pone bien esté donde esté. Sin hora, es un
     evento de día entero. */
  function descargarIcs(entradas, nombre) {
    var ahora = new Date();
    var lineas = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Parroquia Nuestra Señora de Lourdes//Calendario//ES",
                  "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    /* Un aviso con varias fechas —las tres Misas de Aguinaldo— es un solo
       archivo con un evento por fecha. */
    entradas.forEach(function (e) {
      var url = new URL("calendario.html#" + e.id, location.href).href;
      lineas.push("BEGIN:VEVENT", "UID:" + e.id + "@plourdeslaserena.cl", "DTSTAMP:" + sello(ahora));
      if (e.hora) {
        var desde = aUTC(e.fecha, e.hora);
        var finHora = e.fin && e.fin > e.hora ? e.fin : e.hora;
        var hasta = new Date(aUTC(e.fecha, finHora).getTime() + 36e5);
        lineas.push("DTSTART:" + sello(desde), "DTEND:" + sello(hasta));
      } else {
        var sig = fechaDe(e.fecha);
        sig.setDate(sig.getDate() + 1);
        lineas.push("DTSTART;VALUE=DATE:" + e.fecha.replace(/-/g, ""), "DTEND;VALUE=DATE:" + iso(sig).replace(/-/g, ""));
      }
      var descripcion = [];
      if (e.nota) descripcion.push(e.nota);
      if (e.texto) descripcion.push(e.texto);
      e.templos.forEach(function (t) { descripcion.push(t.hora + " " + t.lugar); });
      descripcion.push(url);
      lineas.push("SUMMARY:" + icsTexto(e.titulo));
      if (e.lugar) lineas.push("LOCATION:" + icsTexto(e.lugar + (/serena|andacollo/i.test(e.lugar) ? "" : ", La Serena")));
      lineas.push("DESCRIPTION:" + icsTexto(descripcion.join("\n")), "URL:" + url, "END:VEVENT");
    });
    lineas.push("END:VCALENDAR");
    var contenido = lineas.map(plegar).join("\r\n") + "\r\n";
    var blob = new Blob([contenido], { type: "text/calendar;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (nombre || entradas[0].id) + ".ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);

    function sello(d) {
      return d.getUTCFullYear() + dos(d.getUTCMonth() + 1) + dos(d.getUTCDate()) + "T" +
        dos(d.getUTCHours()) + dos(d.getUTCMinutes()) + "00Z";
    }
  }

  function icsTexto(t) {
    return String(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }

  /* Las líneas de un .ics no pasan de 75 bytes: se parten y la
     continuación empieza con un espacio. Se cuenta en bytes, no en letras,
     porque una tilde ocupa dos. */
  function plegar(linea) {
    var codificar = typeof TextEncoder !== "undefined" ? function (t) { return new TextEncoder().encode(t).length; }
                                                       : function (t) { return unescape(encodeURIComponent(t)).length; };
    var trozos = [], actual = "", limite = 75;
    Array.prototype.forEach.call(Array.from ? Array.from(linea) : linea.split(""), function (c) {
      if (codificar(actual + c) > limite) { trozos.push(actual); actual = " "; limite = 75; }
      actual += c;
    });
    trozos.push(actual);
    return trozos.join("\r\n");
  }

  /* Una fecha y hora de La Serena, como instante UTC. Se mira qué hora
     marca La Serena en el instante supuesto y se corrige la diferencia:
     así sirve con horario de verano y sin él. */
  function aUTC(fecha, hora) {
    var f = fecha.split("-"), h = hora.split(":");
    var supuesto = Date.UTC(+f[0], +f[1] - 1, +f[2], +h[0], +h[1]);
    try {
      var p = {};
      new Intl.DateTimeFormat("en-CA", {
        timeZone: ZONA, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(new Date(supuesto)).forEach(function (x) { p[x.type] = x.value; });
      var visto = Date.UTC(+p.year, +p.month - 1, +p.day, p.hour === "24" ? 0 : +p.hour, +p.minute);
      return new Date(supuesto - (visto - supuesto));
    } catch (e) {
      return new Date(supuesto + 3 * 36e5);
    }
  }

  /* Detiene el fondo mientras hay una ventana abierta: ni se desplaza ni
     recibe el foco. Lo segundo importa tanto como lo primero y faltaba: sin
     `inert`, al pulsar Tab dentro del diálogo el foco se iba a los enlaces de
     la página de detrás, que el visitante no ve. La ventana se cuelga de
     <body>, fuera de .pagina, así que marcarla entera es seguro. */
  function fondoQuieto(si) {
    document.body.style.overflow = si ? "hidden" : "";
    var p = document.querySelector(".pagina");
    if (p && "inert" in p) p.inert = si;
  }

  /* Pide el foco cuando el elemento ya está pintado y es enfocable. Lo usan
     las tres ventanas modales del sitio. */
  function enfocarPronto(el) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.focus(); });
    });
  }

  /* Vuelca dentro de `destino` una copia de lo que hay en `origen`. Se usa
     para la ventana de detalle del calendario: `textContent` aplanaba el
     contenido y se llevaba por delante los enlaces a la dirección de cada
     templo. Lo que se copia es HTML del propio sitio, no texto de nadie de
     fuera, así que clonar los nodos es seguro; y los saltos de línea del
     fuente se conservan igual, que es de lo que vive el `pre-line` de las
     siete Misas de Nochebuena. */
  function copiar(origen, destino) {
    destino.innerHTML = "";
    if (!origen) return;
    var copia = origen.cloneNode(true);
    while (copia.firstChild) destino.appendChild(copia.firstChild);
  }

  function escapar(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
                    .replace(/"/g, "&quot;");
  }

  /* La ventana de detalle. Mismas reglas que el visor de fotografías:
     Escape, botón o fuera; y el foco vuelve a donde se pinchó. */
  function crearVentana() {
    var v = document.createElement("div");
    v.className = "detalle";
    v.setAttribute("role", "dialog");
    v.setAttribute("aria-modal", "true");
    v.setAttribute("aria-labelledby", "detalle-titulo");
    v.innerHTML =
      '<div class="detalle__panel">' +
      '<button class="detalle__cerrar" type="button" aria-label="Cerrar">' +
      '<i class="ico" aria-hidden="true"><svg><use href="#i-x"></use></svg></i></button>' +
      '<p class="detalle__fecha"></p>' +
      '<h2 class="detalle__titulo" id="detalle-titulo"></h2>' +
      '<div class="detalle__datos"></div>' +
      '<p class="detalle__texto"></p>' +
      '<p class="detalle__nota"></p>' +
      '<ol class="detalle__templos misas-navidad"></ol>' +
      "</div>";
    document.body.appendChild(v);

    var fecha = v.querySelector(".detalle__fecha");
    var titulo = v.querySelector(".detalle__titulo");
    var datos = v.querySelector(".detalle__datos");
    var cuerpo = v.querySelector(".detalle__texto");
    var nota = v.querySelector(".detalle__nota");
    var templos = v.querySelector(".detalle__templos");
    var cerrar = v.querySelector(".detalle__cerrar");
    var origen = null;

    function ocultar() {
      v.classList.remove("detalle--abierto");
      fondoQuieto(false);
      if (origen) { origen.focus(); origen = null; }
    }
    cerrar.addEventListener("click", ocultar);
    v.addEventListener("click", function (e) { if (e.target === v) ocultar(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && v.classList.contains("detalle--abierto")) ocultar();
    });

    return {
      abrir: function (acto, desde) {
        origen = desde;
        var d = new Date(acto.anio, acto.mes, acto.dia);
        fecha.textContent = DIAS_LARGOS[(d.getDay() + 6) % 7] + " " + acto.dia +
                            " de " + MESES[acto.mes] + " de " + acto.anio;
        titulo.textContent = acto.titulo;
        var filas = "";
        if (acto.hora) {
          filas += '<p class="datos-icono__linea"><i class="ico" aria-hidden="true"><svg><use href="#i-clock"></use></svg></i>' +
                   "<span>" + escapar(acto.hora) + "</span></p>";
        }
        if (acto.lugar) {
          filas += '<p class="datos-icono__linea"><i class="ico" aria-hidden="true"><svg><use href="#i-map-pin"></use></svg></i>' +
                   "<span></span></p>";
        }
        datos.innerHTML = filas;
        /* El lugar se copia del calendario, que puede traerlo enlazado. */
        if (acto.lugar) copiar(acto.nodoLugar, datos.lastElementChild.querySelector("span"));
        datos.hidden = !filas;
        copiar(acto.nodoTexto, cuerpo);
        cuerpo.hidden = !acto.detalle;
        /* La nota y los templos se copian como el texto, con sus enlaces: la
           Nochebuena se abre desde la cuadrícula, y sin su lista la ventana
           diría «a distinta hora» sin decir a cuál. */
        copiar(acto.nodoNota, nota);
        nota.hidden = !acto.nodoNota;
        copiar(acto.nodoTemplos, templos);
        templos.hidden = !acto.nodoTemplos;
        v.classList.add("detalle--abierto");
        fondoQuieto(true);
        // Ver la nota del visor: el foco va dos cuadros después.
        enfocarPronto(cerrar);
      }
    };
  }


  /* ------------------------------------------------------------------------
     Sacramentos: el selector y una ficha a la vez
     En el HTML el selector son siete enlaces a las fichas y se ven las
     siete, una debajo de otra: sin JavaScript es un índice y la página se
     lee entera. Aquí los enlaces se cambian por botones con aria-pressed y
     se deja a la vista solo la ficha elegida.

     Los menús de las trece páginas enlazan cada sacramento por ancla
     (#sac-bautismo), así que al llegar con una se elige esa y se lleva la
     vista a ella. Al elegir con un botón la dirección se reescribe con
     replaceState, para que «Compartir» y el botón de atrás no cambien de
     sentido; y si la ficha queda por debajo de la pantalla —en el teléfono,
     con el selector encima, pasa siempre— se baja hasta ella, porque un
     botón que cambia algo que no se ve parece no hacer nada.
     ------------------------------------------------------------------------ */
  function iniciarSacramentos() {
    var nav = document.querySelector("nav.selector-sac");
    var contenedor = document.querySelector(".fichas-sac");
    if (!nav || !contenedor) return;
    var fichas = contenedor.querySelectorAll(".ficha-sac");
    if (!fichas.length) return;

    var grupo = document.createElement("div");
    grupo.className = nav.className;
    grupo.setAttribute("role", "group");
    grupo.setAttribute("aria-label", nav.getAttribute("aria-label") || "Elegir sacramento");
    var botones = [];
    Array.prototype.forEach.call(nav.querySelectorAll("a.selector-sac__opcion"), function (a) {
      var id = a.getAttribute("href").slice(1);
      if (!document.getElementById(id)) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = a.className;
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-controls", id);
      while (a.firstChild) b.appendChild(a.firstChild);
      b.addEventListener("click", function () { elegir(id, true, true); });
      botones.push(b);
      grupo.appendChild(b);
    });
    if (!botones.length) return;
    nav.parentNode.replaceChild(grupo, nav);
    contenedor.classList.add("fichas-sac--una");

    function elegir(id, llevar, escribir) {
      var elegida = null;
      Array.prototype.forEach.call(fichas, function (f) {
        f.hidden = f.id !== id;
        if (f.id === id) elegida = f;
      });
      botones.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("aria-controls") === id ? "true" : "false");
      });
      if (escribir && history.replaceState) history.replaceState(null, "", "#" + id);
      if (llevar && elegida) {
        var r = elegida.getBoundingClientRect();
        if (r.top < 0 || r.top > window.innerHeight * 0.55) {
          var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          elegida.scrollIntoView({ block: "start", behavior: quieto ? "auto" : "smooth" });
        }
      }
    }

    function porAncla(llevar) {
      var id = location.hash.slice(1);
      var f = id && document.getElementById(id);
      if (f && f.classList.contains("ficha-sac")) { elegir(id, llevar, false); return true; }
      return false;
    }
    if (!porAncla(true)) elegir(fichas[0].id, false, false);
    window.addEventListener("hashchange", function () { porAncla(true); });
    activarCompartir(contenedor);
  }


  /* ------------------------------------------------------------------------
     7 bis. Ventanas de contenido
     Un botón abre en una ventana un trozo de la propia página. Es para lo que
     hay que poder consultar y no hay que leer de paso: el reglamento de la
     sala velatoria son quince puntos, y en la ficha se llevaba la mitad del
     alto para un texto que se consulta una vez en la vida.

     La red de seguridad es la del calendario, al revés: **el contenido está
     en el HTML y se ve**, y solo cuando el JavaScript ha podido montar la
     ventana lo esconde y enseña el botón. Si no corre, el reglamento se lee
     entero en la página y no falta nada.

     El contenido se MUEVE a la ventana, no se copia: una copia duplicaría los
     id de dentro y dejaría dos textos que mantener. Un comentario le guarda
     el sitio para devolverlo al cerrar.
     ------------------------------------------------------------------------ */
  function iniciarVentanas() {
    var botones = document.querySelectorAll("[data-abre]");
    if (!botones.length) return;

    var v = document.createElement("div");
    v.className = "detalle ventana";
    v.setAttribute("role", "dialog");
    v.setAttribute("aria-modal", "true");
    v.innerHTML =
      '<div class="detalle__panel ventana__panel">' +
      '<button class="detalle__cerrar" type="button" aria-label="Cerrar">' +
      '<i class="ico" aria-hidden="true"><svg><use href="#i-x"></use></svg></i></button>' +
      '<div class="ventana__cuerpo"></div>' +
      "</div>";
    document.body.appendChild(v);

    var panel = v.querySelector(".ventana__panel");
    var cuerpo = v.querySelector(".ventana__cuerpo");
    var cerrar = v.querySelector(".detalle__cerrar");
    var fuente = null, ancla = null, origen = null;

    function ocultar() {
      v.classList.remove("detalle--abierto");
      fondoQuieto(false);
      if (fuente) {
        ancla.parentNode.insertBefore(fuente, ancla);
        ancla.parentNode.removeChild(ancla);
        fuente.hidden = true;
        fuente = null;
        ancla = null;
      }
      if (origen) { origen.focus(); origen = null; }
    }
    cerrar.addEventListener("click", ocultar);
    v.addEventListener("click", function (e) { if (e.target === v) ocultar(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && v.classList.contains("detalle--abierto")) ocultar();
    });

    function montar(boton) {
      var destino = document.getElementById(boton.getAttribute("data-abre"));
      if (!destino) return;
      // Hasta esta línea el contenido se veía: solo se esconde cuando ya hay
      // ventana que lo enseñe.
      destino.hidden = true;
      boton.hidden = false;
      boton.setAttribute("aria-haspopup", "dialog");
      boton.addEventListener("click", function () {
        fuente = destino;
        ancla = document.createComment("ventana");
        destino.parentNode.insertBefore(ancla, destino);
        destino.hidden = false;
        cuerpo.appendChild(destino);
        var titulo = destino.querySelector(".ventana__titulo");
        if (titulo) {
          if (!titulo.id) titulo.id = destino.id + "-titulo";
          v.setAttribute("aria-labelledby", titulo.id);
        }
        origen = boton;
        panel.scrollTop = 0;
        v.classList.add("detalle--abierto");
        fondoQuieto(true);
        enfocarPronto(cerrar);
      });
    }
    for (var i = 0; i < botones.length; i++) montar(botones[i]);
  }


  /* ------------------------------------------------------------------------
     8. Lo próximo del calendario, en la portada
     Alimenta dos cosas con una sola lectura de calendario.html: el bloque
     «Este mes en la parroquia» y el atajo flotante. Ninguna de las dos tiene
     copiadas las actividades, que es como se termina anunciando la kermés de
     septiembre en noviembre. Si la petición falla, el bloque se queda con su
     título y su botón y la píldora no aparece: nunca un hueco ni un error.
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     El registro: una sola lista de celebraciones y cambios para todo el sitio
     Es la agenda de calendario.html, y no hay otra. La barra azul de las
     trece páginas, «Este mes en la parroquia» y la píldora de la portada la
     leen de aquí, con UNA sola petición por página aunque la lean tres.

     **Está en el HTML y no en un JSON a propósito.** Así el mes se lee sin
     JavaScript, se lee al abrir el archivo con doble clic —un fetch de un
     archivo local lo bloquea el navegador— y lo ven Google y WhatsApp. Es
     la misma red de seguridad del revelado y de la cuadrícula: el dato está
     en la página, y el código solo lo reparte.

     Lo que cada entrada aporta, y de dónde:
       id, data-fecha, data-tipo, data-estado, data-validado,
       data-destacada (la cuenta regresiva de Avisos)          · atributos
       hora, título, lugar, nota                              · .actividad__*
       templos                                                · .actividad__templos

     **La hora se escribe una sola vez**, en .actividad__hora, y de ahí se
     saca. Tenerla además en un atributo sería el mismo dato en dos sitios
     de la misma entrada, que es justo lo que el registro vino a impedir.
     ------------------------------------------------------------------------ */
  var ZONA = "America/Santiago";
  var MESES_BREVES = ["ene", "feb", "mar", "abr", "may", "jun",
                      "jul", "ago", "sep", "oct", "nov", "dic"];

  function dos(n) { return (n < 10 ? "0" : "") + n; }

  /* «9:30» y «09:30» tienen que ordenar igual, y se comparan como texto. */
  function normalHora(h) {
    var t = h.split(":");
    return dos(+t[0]) + ":" + t[1];
  }

  /* La fecha y la hora de La Serena, no las del visitante: quien entra desde
     fuera de Chile tiene que ver el día de la parroquia, no el suyo.

     Con  ?ahora=2026-12-24T17:00  en la dirección se finge otro momento. Es
     para probar qué dirá la barra un día cualquiera sin esperar a ese día, y
     no hace nada más: no se guarda ni se propaga a los enlaces. */
  function ahoraChile() {
    var prueba = /[?&]ahora=(\d{4}-\d{2}-\d{2})(?:T(\d{1,2}:\d{2}))?/.exec(location.search);
    if (prueba) return { fecha: prueba[1], hora: normalHora(prueba[2] || "00:00") };
    var d = new Date();
    try {
      var p = {};
      new Intl.DateTimeFormat("en-CA", {
        timeZone: ZONA, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      // Algún navegador escribe la medianoche como «24».
      return { fecha: p.year + "-" + p.month + "-" + p.day,
               hora: (p.hour === "24" ? "00" : p.hour) + ":" + p.minute };
    } catch (e) {
      // Sin zonas horarias: el reloj del visitante, que en La Serena es el mismo.
      return { fecha: d.getFullYear() + "-" + dos(d.getMonth() + 1) + "-" + dos(d.getDate()),
               hora: dos(d.getHours()) + ":" + dos(d.getMinutes()) };
    }
  }

  /* Un número por día, para restar fechas. Date.UTC no tiene horario de
     verano, así que entre dos fechas no se cuela nunca una hora de más. */
  function numeroDia(fecha) {
    var t = fecha.split("-");
    return Math.round(Date.UTC(+t[0], +t[1] - 1, +t[2]) / 864e5);
  }

  var registroPedido = null;
  function leerRegistro() {
    if (registroPedido) return registroPedido;
    if (typeof Promise === "undefined") return null;
    /* En la propia página del calendario no hace falta pedir nada. */
    var aqui = document.querySelector(".agenda[data-mes]");
    if (aqui) {
      registroPedido = Promise.resolve(entradasDe(aqui));
    } else if (typeof fetch === "function") {
      registroPedido = fetch("calendario.html", { credentials: "same-origin" })
        .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var agenda = doc.querySelector(".agenda[data-mes]");
          return agenda ? entradasDe(agenda) : [];
        });
    } else {
      return null;
    }
    return registroPedido;
  }

  function entradasDe(agenda) {
    var lista = [];
    Array.prototype.forEach.call(agenda.querySelectorAll(".actividad"), function (li) {
      var fecha = li.getAttribute("data-fecha") || "";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return;
      var horaTexto = dato(li, ".actividad__hora");
      var horas = (horaTexto.match(/\d{1,2}:\d{2}/g) || []).map(normalHora);
      var templos = [];
      Array.prototype.forEach.call(li.querySelectorAll(".actividad__templos li"), function (t) {
        var negrita = t.querySelector("strong");
        var enlace = t.querySelector("a[href]");
        var h = negrita ? (negrita.textContent.match(/\d{1,2}:\d{2}/) || [""])[0] : "";
        templos.push({
          hora: h ? normalHora(h) : "",
          lugar: t.textContent.replace(negrita ? negrita.textContent : "", "").trim(),
          href: enlace ? enlace.getAttribute("href") : ""
        });
      });
      /* Hasta cuándo sigue en pie: la última hora que se nombra, sea la del
         tramo de arriba o la del último templo de la lista. */
      var fin = horas.length ? horas[horas.length - 1] : "";
      templos.forEach(function (t) { if (t.hora > fin) fin = t.hora; });
      lista.push({
        id: li.id,
        fecha: fecha,
        hora: horas.length ? horas[0] : "",
        fin: fin,
        horaTexto: horaTexto,
        tipo: li.getAttribute("data-tipo") || "",
        estado: li.getAttribute("data-estado") || "",
        validado: li.getAttribute("data-validado") || "",
        destacada: li.getAttribute("data-destacada") || "",
        titulo: dato(li, ".actividad__titulo"),
        lugar: dato(li, ".actividad__lugar"),
        nota: dato(li, ".actividad__nota"),
        texto: dato(li, ".actividad__texto"),
        templos: templos
      });
    });
    lista.sort(function (a, b) {
      if (a.fecha !== b.fecha) return a.fecha < b.fecha ? -1 : 1;
      var ha = a.hora || "99:99", hb = b.hora || "99:99";
      return ha < hb ? -1 : ha > hb ? 1 : 0;
    });
    return lista;

    /* [POR COMPLETAR] es el marcador del sitio para un dato que la parroquia
       todavía no confirma. En el calendario se ve, que es donde lo tiene que
       ver quien lo mantiene; fuera de él se omite, porque ahí solo sería
       ruido para el visitante. */
    function dato(li, sel) {
      var el = li.querySelector(sel);
      var t = el ? el.textContent.trim() : "";
      return t.indexOf("[POR COMPLETAR]") !== -1 ? "" : t;
    }
  }

  /* ¿Sigue en pie? Lo de un día pasado, no. Lo de hoy, hasta dos horas
     después de empezar —de empezar la última, si son varios templos— y nunca
     más allá de la medianoche. Lo que no tiene hora, hasta que acaba el día. */
  function sigueEnPie(e, ahora) {
    if (e.fecha !== ahora.fecha) return e.fecha > ahora.fecha;
    if (!e.fin) return true;
    var t = e.fin.split(":");
    return ahora.hora < dos(Math.min(+t[0] + 2, 24)) + ":" + t[1];
  }

  /* ------------------------------------------------------------------------
     La barra azul: el cambio de horario más cercano
     **Nace con el horario de siempre escrito en el HTML** de las trece
     páginas, y este código solo lo sustituye cuando encuentra algo más
     cercano. Sin JavaScript, sin red o abriendo el archivo con doble clic,
     se queda el horario habitual: un dato verdadero, no un hueco. Es la
     regla 3 del documento de cambios, y por eso no hay que escribirla aquí.

     Regla 1: un cambio de horario (data-estado) en los próximos 14 días. Si
     dos caen el mismo día manda el más grave: suspendida, horario especial,
     por confirmar y misa adicional.
     Regla 2: si no hay ninguno, la próxima actividad de la parroquia con
     hora en los próximos 7 días.

     «por-confirmar» es un cambio que seguro lo es pero sin saber cuál: el
     8, el 24 y el 25 de diciembre de 2026, mientras Secretaría no dice si la
     Misa de las 19:00 se mantiene. Cuenta como cambio —sea cual sea la
     respuesta, lo es— y sale sin etiqueta, porque no se sabe qué palabra
     ponerle. Sin él, la regla 1 se saltaba la Inmaculada del martes 8 y
     anunciaba el Aguinaldo del sábado 12.
     ------------------------------------------------------------------------ */
  var PRIORIDAD = { "suspendida": 0, "horario-especial": 1, "por-confirmar": 2, "misa-adicional": 3 };
  var ROTULO_ESTADO = { "suspendida": "Suspendida", "horario-especial": "Horario especial",
                        "misa-adicional": "Misa adicional" };

  function iniciarFranja() {
    var hueco = document.querySelector(".barra-superior__misas");
    if (!hueco) return;
    var pedido = leerRegistro();
    if (!pedido) return;
    pedido.then(function (lista) {
      var ahora = ahoraChile();
      var hoy = numeroDia(ahora.fecha);
      function dentroDe(dias) {
        return function (e) { return numeroDia(e.fecha) - hoy <= dias; };
      }
      var vivas = lista.filter(function (e) { return sigueEnPie(e, ahora); });

      var cambio = vivas
        .filter(function (e) { return PRIORIDAD.hasOwnProperty(e.estado); })
        .filter(dentroDe(14))
        .sort(function (a, b) {
          if (a.fecha !== b.fecha) return a.fecha < b.fecha ? -1 : 1;
          return PRIORIDAD[a.estado] - PRIORIDAD[b.estado];
        })[0];
      var elegida = cambio || vivas
        .filter(function (e) { return e.tipo === "parroquia" && e.hora; })
        .filter(dentroDe(7))[0];

      if (elegida) pintarFranja(hueco, elegida, numeroDia(elegida.fecha) - hoy);
    }, function () { /* se queda el horario de siempre */ });
  }

  function pintarFranja(hueco, e, faltan) {
    var cuando;
    if (faltan === 0) cuando = "Hoy";
    else if (faltan === 1) cuando = "Mañana";
    else {
      var t = e.fecha.split("-");
      var dia = new Date(Date.UTC(+t[0], +t[1] - 1, +t[2])).getUTCDay();
      cuando = DIAS_CORTOS[(dia + 6) % 7] + " " + (+t[2]) + " " + MESES_BREVES[+t[1] - 1];
    }
    /* Título, hora y lugar, con el punto medio de la barra de siempre: es el
       orden del documento, y en el teléfono, que corta a dos líneas, lo que
       se pierde es el final del lugar.

       **Una suspendida va al revés: primero la nota, después el motivo.** El
       título de una suspensión es la causa —«Fiesta Grande de Andacollo»—, y
       con el orden de siempre el teléfono cortaba justo en «no hay Misa», lo
       único que importa. La nota se escribe para leerse sola, y aquí va con
       minúscula porque sigue a los dos puntos de «Mañana:». */
    var partes;
    if (e.estado === "suspendida" && e.nota) {
      partes = [e.nota.charAt(0).toLowerCase() + e.nota.slice(1).replace(/\.$/, ""), e.titulo];
    } else {
      partes = [e.titulo];
      if (e.horaTexto) partes.push(e.horaTexto);
      if (e.lugar) partes.push(e.lugar);
    }

    var rotulo = ROTULO_ESTADO[e.estado];
    /* Una suspendida o un horario especial cambian lo que el visitante vino
       a buscar, así que la franja lo lleva a la caja de cambios de
       Horarios, donde está al lado del horario de siempre. El resto va a su
       ficha del calendario. Es lo que pide el documento de cambios. */
    var destino = (e.estado === "suspendida" || e.estado === "horario-especial")
      ? "horarios.html#cambio-" + e.id
      : "calendario.html" + (e.id ? "#" + e.id : "");
    hueco.innerHTML =
      '<i class="ico" aria-hidden="true"><svg><use href="#i-calendar-dots"></use></svg></i>' +
      '<a class="franja" href="' + escapar(destino) + '">' +
        '<span class="franja__linea">' +
          (rotulo ? '<span class="estado estado--' + e.estado + '">' + rotulo + "</span> " : "") +
          "<strong>" + cuando + ":</strong> " + escapar(partes.join(" · ")) +
        "</span>" +
      "</a>";
    var barra = hueco.closest(".barra-superior");
    if (!barra) return;
    barra.classList.add("barra-superior--franja");
    ajustarBarra(barra);
  }

  /* La campaña de la derecha se queda **solo si cabe**, como pide el
     documento de cambios. Un aviso de la franja largo —la suspendida del 26,
     con su nota— parte la barra en dos filas a 1280px, y una barra que dobla
     su alto en las trece páginas cuesta más que lo que aporta la campaña,
     que sigue en la portada y en Avisos. El teléfono no se toca. Se mide
     en vez de suponerlo porque depende del texto de ese día, y se vuelve a
     medir al cargar la tipografía, que cambia el ancho de todo. */
  function ajustarBarra(barra) {
    var grupos = barra.querySelectorAll(".barra-superior__grupo");
    if (grupos.length < 2) return;
    var pendiente = false;
    function medir() {
      pendiente = false;
      barra.classList.remove("barra-superior--apretada");
      if (grupos[1].offsetTop > grupos[0].offsetTop + 4) {
        barra.classList.add("barra-superior--apretada");
      }
    }
    medir();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
    window.addEventListener("resize", function () {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(medir);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     «Este mes en la parroquia», en la portada
     Las tres próximas entradas de la parroquia y, si en lo que queda del mes
     no hay tres, se completan con fiestas litúrgicas. Una celebración que se
     repite —los Aguinaldos— sale una sola vez, con las fechas siguientes al
     final: «también sáb 12 y 19». Lo de hoy lleva la fecha en oro, y nunca
     sale una ficha pasada: se usa la misma regla de la barra, sigueEnPie().
     ------------------------------------------------------------------------ */
  function iniciarProximas() {
    var caja = document.querySelector(".proximas[data-origen]");
    var pastilla = document.querySelector(".flotante");

    /* Una píldora con data-fijo trae su texto escrito en el HTML —hoy, la de
       las Misas de Navidad—, así que no espera a la lectura del calendario:
       se vigila desde ya y sale de este camino. Si la petición falla, o si
       no hay JavaScript, se queda visible, que es lo que tiene que pasar con
       el aviso más importante del mes. */
    if (pastilla && pastilla.hasAttribute("data-fijo")) {
      vigilarPastilla(pastilla);
      pastilla = null;
    }

    if (!caja && !pastilla) return;
    var pedido = leerRegistro();
    if (!pedido) return;

    pedido.then(function (lista) {
      var ahora = ahoraChile();
      var vivas = lista.filter(function (e) { return sigueEnPie(e, ahora); });
      if (!vivas.length) return;
      if (caja) pintarTarjetas(caja, elegirProximas(vivas, ahora), ahora);
      if (pastilla) encenderPastilla(pastilla, { fecha: fechaDe(vivas[0].fecha), titulo: vivas[0].titulo });
    }, function () { /* se queda el título y el botón */ });
  }

  function fechaDe(f) {
    var t = f.split("-");
    return new Date(+t[0], +t[1] - 1, +t[2]);
  }

  function elegirProximas(vivas, ahora) {
    var grupos = [], porTitulo = {};
    vivas.forEach(function (e) {
      if (e.tipo !== "parroquia") return;
      var g = porTitulo[e.titulo];
      if (g) { g.tambien.push(e); return; }
      g = { e: e, tambien: [] };
      porTitulo[e.titulo] = g;
      grupos.push(g);
    });
    grupos = grupos.slice(0, 3);
    if (grupos.length < 3) {
      var mes = ahora.fecha.slice(0, 7);
      vivas.forEach(function (e) {
        if (grupos.length < 3 && e.tipo === "liturgia" && e.fecha.slice(0, 7) === mes) {
          grupos.push({ e: e, tambien: [] });
        }
      });
      grupos.sort(function (a, b) { return a.e.fecha < b.e.fecha ? -1 : a.e.fecha > b.e.fecha ? 1 : 0; });
    }
    return grupos;
  }

  var DIAS_BREVES = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"];

  /* «sáb 12 y 19» si todas caen el mismo día de la semana; si no,
     «sáb 12 y dom 13». */
  function tambienTexto(entradas) {
    var dias = entradas.map(function (e) { var d = fechaDe(e.fecha); return { s: DIAS_BREVES[(d.getDay() + 6) % 7], n: d.getDate() }; });
    var mismo = dias.every(function (d) { return d.s === dias[0].s; });
    var partes = dias.map(function (d, i) { return (mismo && i > 0) ? String(d.n) : d.s + " " + d.n; });
    return partes.length > 1 ? partes.slice(0, -1).join(", ") + " y " + partes[partes.length - 1] : partes[0];
  }

  /* «hora · lugar». Con varios templos, el tramo de horas y la de la
     parroquia: «18:00 a 21:00 hrs. según templo · Parroquia 21:00». El
     detalle por templo está en el calendario. */
  function datoDe(e) {
    var partes = [];
    if (e.nota) partes.push(e.nota.replace(/\.$/, ""));
    if (e.templos.length) {
      var horas = e.templos.map(function (t) { return t.hora; }).filter(Boolean).sort();
      if (horas.length) {
        partes.push(horas[0] === horas[horas.length - 1] ? horas[0] + " hrs."
          : horas[0] + " a " + horas[horas.length - 1] + " hrs. según templo");
      }
      var parroquia = e.templos.filter(function (t) { return t.hora && /parroquia/i.test(t.lugar); })[0];
      if (parroquia) partes.push("Parroquia " + parroquia.hora);
    } else {
      if (e.horaTexto) partes.push(e.horaTexto);
      if (e.lugar) partes.push(e.lugar);
    }
    return partes.join(" · ");
  }

  function pintarTarjetas(caja, grupos, ahora) {
    var html = "";
    grupos.forEach(function (g) {
      var e = g.e, d = fechaDe(e.fecha), hoy = e.fecha === ahora.fecha;
      var dia = DIAS_BREVES[(d.getDay() + 6) % 7];
      var rotulo = ROTULO_ESTADO[e.estado];
      var dato = datoDe(e);
      if (g.tambien.length) dato += (dato ? " · " : "") + "también " + tambienTexto(g.tambien);
      var url = "calendario.html#" + e.id;
      var cuando = dia + " " + d.getDate() + " " + MESES_BREVES[d.getMonth()] +
                   (e.hora ? " · " + e.hora + " hrs." : "");
      html += '<article class="proxima' + (hoy ? " proxima--hoy" : "") + '">' +
        '<p class="proxima__fecha">' + (hoy ? '<span class="solo-lectores">Hoy, </span>' : "") +
          '<span class="proxima__dia-semana">' + dia + "</span>" +
          '<span class="proxima__numero">' + d.getDate() + "</span>" +
          '<span class="proxima__mes">' + MESES_BREVES[d.getMonth()] + "</span></p>" +
        '<div class="proxima__cuerpo">' +
          '<h3 class="proxima__titulo">' + escapar(e.titulo) +
            (rotulo ? ' <span class="estado estado--' + e.estado + '">' + rotulo + "</span>" : "") + "</h3>" +
          (dato ? '<p class="proxima__dato">' + escapar(dato) + "</p>" : "") +
        "</div>" +
        '<p class="proxima__acciones">' +
          '<a class="proxima__accion" href="' + escapar(url) + '">Ver detalle</a>' +
          '<button class="proxima__accion" type="button" data-compartir="' + escapar(url) +
            '" data-titulo="' + escapar(e.titulo) + '" data-texto="' + escapar(cuando) + '" hidden>Compartir</button>' +
        "</p></article>";
    });
    caja.innerHTML = html;
    activarCompartir(caja);
  }

  /* Escribe en la píldora la actividad más próxima y la enciende. */
  function encenderPastilla(pastilla, acto) {
    pastilla.querySelector(".flotante__dato").textContent =
      DIAS_BREVES[(acto.fecha.getDay() + 6) % 7] + " " + acto.fecha.getDate() + " " +
      MESES_BREVES[acto.fecha.getMonth()] + " · " + acto.titulo;
    pastilla.hidden = false;
    vigilarPastilla(pastilla);
  }

  /* La píldora se esconde sobre el hero, donde taparía los botones de Misa, y
     junto al pie, donde taparía los datos de contacto.
     Pone las dos clases a la vez porque las dos píldoras parten de sitios
     opuestos: la de siempre nace apagada y se enciende con --visible, y la
     de Navidad nace encendida y se apaga con --oculto. */
  function vigilarPastilla(pastilla) {
    var pie = document.querySelector(".pie");
    var hero = document.querySelector(".hero");
    var pendiente = false;
    function mirar() {
      pendiente = false;
      var altoHero = hero ? hero.offsetHeight : 400;
      var pasadoHero = window.scrollY > altoHero * 0.6;
      var pieALaVista = pie && pie.getBoundingClientRect().top < window.innerHeight;
      var aLaVista = pasadoHero && !pieALaVista;
      pastilla.classList.toggle("flotante--visible", aLaVista);
      pastilla.classList.toggle("flotante--oculto", !aLaVista);
      /* Escondida solo es transparente, y un enlace transparente se sigue
         alcanzando con el tabulador: el foco caía en algo que no se ve.
         inert lo saca del teclado y del lector de pantalla mientras tanto. */
      pastilla.inert = !aLaVista;
    }
    function alDesplazar() {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(mirar);
    }
    mirar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    window.addEventListener("resize", alDesplazar, { passive: true });
  }

  /* ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     10. Avisos de la portada: uno destacado y tres breves
     El destacado es el aviso vigente con la fecha más próxima; si dos caen
     el mismo día, gana el que tiene estado de horario. Las fechas y el
     estado salen del calendario —data-registro lleva los id de sus
     entradas—, así que un aviso no puede decir una cosa y el calendario
     otra. Una campaña que no está en el calendario lleva data-hasta.
     Lo que ya pasó se retira solo; caben cuatro. Sin JavaScript, o si la
     lectura falla, se queda el orden del HTML, con el primero destacado.
     ------------------------------------------------------------------------ */
  function iniciarAvisosInicio() {
    var rejilla = document.querySelector(".avisos-inicio__rejilla");
    if (!rejilla) return;
    activarCompartir(rejilla);
    var pedido = leerRegistro();
    if (!pedido) return;
    var avisos = Array.prototype.slice.call(rejilla.querySelectorAll(".aviso-inicio"));

    pedido.then(function (lista) {
      var ahora = ahoraChile();
      var r = clasificarAvisos(avisos, lista, ahora);
      r.pasados.forEach(function (v) { v.art.parentNode.removeChild(v.art); });
      if (!r.vigentes.length) {
        /* Sin avisos vigentes la sección no deja plantillas a la vista. */
        var seccion = rejilla.closest("section");
        if (seccion) seccion.hidden = true;
        return;
      }
      r.vigentes.forEach(function (v, i) {
        if (i >= 4) { v.art.parentNode.removeChild(v.art); return; }
        v.art.classList.toggle("aviso-inicio--destacado", i === 0);
        /* La pieza del destacado se ve a unos 560px como mucho y la de un
           breve a 320: el sizes le dice al navegador cuál de las dos
           versiones bajar. */
        var foto = v.art.querySelector(".aviso-inicio__foto");
        if (foto) foto.sizes = i === 0 ? "(max-width: 760px) 100vw, (max-width: 960px) 44vw, 560px" : "(max-width: 760px) 96px, (max-width: 960px) 104px, 320px";
        rejilla.appendChild(v.art);
        var etiquetas = v.art.querySelector(".aviso-inicio__etiquetas");
        if (etiquetas) etiquetas.innerHTML = etiquetasDe(v, ahora);
      });
    }, function () { /* se queda el orden del HTML */ });
  }

  /* El «Hoy» y el estado de un aviso, sacados de su próxima entrada. */
  function etiquetasDe(v, ahora) {
    if (!v.proxima) return "";
    var html = "";
    if (v.proxima.fecha === ahora.fecha) html += '<span class="estado estado--hoy">Hoy</span>';
    var rotulo = ROTULO_ESTADO[v.proxima.estado];
    if (rotulo) html += '<span class="estado estado--' + v.proxima.estado + '">' + rotulo + "</span>";
    return html;
  }

  /* Reparte los avisos entre vigentes y pasados, con la regla de la
     portada y de la página de Avisos, que es la misma:
     - data-registro: los id de sus entradas del calendario. Sigue en pie
       mientras alguna siga en pie (sigueEnPie, la regla de la barra). Un id
       que ya no está en el calendario es de un mes que se fue.
     - data-hasta="AAAA-MM-DD": se va al día siguiente.
     - data-sin-plazo: vigente, con una fecha de término que aún no se sabe.
     - Sin ninguno de los tres: permanente, y va al final.
     Los vigentes van por fecha; si dos coinciden, primero el que tiene
     estado y después el de hora más temprana. */
  function clasificarAvisos(arts, lista, ahora) {
    var porId = {};
    lista.forEach(function (e) { porId[e.id] = e; });
    var vigentes = [], pasados = [];
    arts.forEach(function (art, orden) {
      var ids = (art.getAttribute("data-registro") || "").split(/\s+/).filter(Boolean);
      var hasta = art.getAttribute("data-hasta") || "";
      var v = { art: art, orden: orden, proxima: null, fecha: "9999-12-31", ultima: "", permanente: false };
      if (ids.length) {
        var suyas = ids.map(function (id) { return porId[id]; }).filter(Boolean);
        suyas.forEach(function (e) { if (e.fecha > v.ultima) v.ultima = e.fecha; });
        var vivas = suyas.filter(function (e) { return sigueEnPie(e, ahora); })
          .sort(function (a, b) { return (a.fecha + (a.hora || "99:99")) < (b.fecha + (b.hora || "99:99")) ? -1 : 1; });
        if (!vivas.length) { pasados.push(v); return; }
        v.proxima = vivas[0];
        v.fecha = v.proxima.fecha;
      } else if (hasta) {
        v.ultima = hasta;
        if (hasta < ahora.fecha) { pasados.push(v); return; }
        v.fecha = hasta;
      } else {
        /* data-sin-plazo: vigente y con término, pero sin fecha todavía. Se
           ordena con los permanentes, sin decir que lo es. */
        v.permanente = !art.hasAttribute("data-sin-plazo");
      }
      vigentes.push(v);
    });
    function conEstado(v) { return v.proxima && v.proxima.estado ? 1 : 0; }
    function hora(v) { return v.proxima && v.proxima.hora || "99:99"; }
    vigentes.sort(function (a, b) {
      if (a.fecha !== b.fecha) return a.fecha < b.fecha ? -1 : 1;
      if (conEstado(a) !== conEstado(b)) return conEstado(b) - conEstado(a);
      if (hora(a) !== hora(b)) return hora(a) < hora(b) ? -1 : 1;
      return a.orden - b.orden;
    });
    pasados.sort(function (a, b) { return a.ultima < b.ultima ? 1 : a.ultima > b.ultima ? -1 : a.orden - b.orden; });
    return { vigentes: vigentes, pasados: pasados };
  }

  /* ------------------------------------------------------------------------
     Avisos: la página
     Lo mismo que la portada, con todo: los avisos se ordenan y se retiran
     solos con clasificarAvisos(), y además llevan la fecha sobre la imagen,
     cuánto falta («En 3 días»), los filtros con su cuenta, «Agregar a mi
     calendario» desde el registro y «Copiar datos de transferencia».

     **Tarjetas parejas** (documento de cambios, versión 14, punto 8): todas
     miden lo mismo, y lo que no cabe —el detalle— se abre con «Ver
     detalles +» en una capa que tapa la tarjeta sin cambiarle el tamaño ni
     mover las vecinas. En el teléfono, en una columna, el detalle se abre
     debajo. Ver prepararDetalle().

     **Sin JavaScript se ve la página entera, en el orden del HTML**, con
     los desplegables abiertos y sin ningún botón que no haga nada: los
     filtros, «Agregar», «Copiar» y «Compartir» nacen con hidden.

     **Un aviso vencido no desaparece**: baja a «Avisos que ya pasaron» con
     su enlace funcionando. Quien llega con un enlace viejo lo encuentra,
     con la etiqueta «Ya pasó». Si el registro no se puede leer, los avisos
     con data-registro se quedan como vigentes: es mejor un aviso de más que
     uno de menos.
     ------------------------------------------------------------------------ */
  function iniciarAvisos() {
    var lista = document.querySelector(".avisos-lista");
    if (!lista) return;
    var pagina = lista.closest("section") || document;
    iniciarDesplegables(pagina);
    activarCompartir(pagina);
    activarCopiar(pagina);
    var arts = Array.prototype.slice.call(lista.querySelectorAll(".aviso"));
    arts.forEach(prepararDetalle);
    var ahora = ahoraChile();
    var pedido = leerRegistro();
    if (pedido) pedido.then(montar, function () { montar(null); });
    else montar(null);

    function montar(registro) {
      var r = registro ? clasificarAvisos(arts, registro, ahora)
                       : clasificarAvisos(arts.filter(function (a) { return !a.hasAttribute("data-registro"); }), [], ahora);
      if (!registro) {
        /* Sin registro, los del calendario se quedan donde están. */
        arts.forEach(function (art, i) {
          if (art.hasAttribute("data-registro")) r.vigentes.push({ art: art, orden: i, proxima: null, fecha: "", ultima: "" });
        });
      }
      var porId = {};
      (registro || []).forEach(function (e) { porId[e.id] = e; });

      /* --- Los vigentes, en orden, con cuánto falta y su fecha ------------ */
      r.vigentes.forEach(function (v) {
        lista.appendChild(v.art);
        var etiquetas = v.art.querySelector(".aviso__etiquetas");
        var esHoy = v.proxima && v.proxima.fecha === ahora.fecha;
        if (etiquetas && v.proxima) {
          var rotulo = ROTULO_ESTADO[v.proxima.estado];
          etiquetas.innerHTML = (esHoy ? '<span class="estado estado--hoy">Hoy</span>' : "") + etiquetas.innerHTML +
            (rotulo ? '<span class="estado estado--' + v.proxima.estado + '">' + rotulo + "</span>" : "");
        }
        /* Solo el de hoy lleva el filete dorado: es el «hoy» del sitio. */
        if (esHoy) v.art.classList.add("aviso--hoy");
        cuenta(v, cuantoFalta(v, ahora));
        sello(v);
      });

      /* --- Los pasados, al archivo ----------------------------------------- */
      var archivo = document.querySelector(".avisos-archivo");
      if (archivo && r.pasados.length) {
        var listaArchivo = archivo.querySelector(".avisos-archivo__lista");
        var piezas = document.createElement("div");
        piezas.className = "avisos-archivo__piezas";
        archivo.appendChild(piezas);
        r.pasados.forEach(function (v) {
          v.pasado = true;
          v.art.hidden = true;
          piezas.appendChild(v.art);
          var etiquetas = v.art.querySelector(".aviso__etiquetas");
          if (etiquetas) etiquetas.innerHTML = '<span class="estado estado--pasado">Ya pasó</span>' + etiquetas.innerHTML;
          cuenta(v, v.ultima ? "Terminó el " + fechaBreve(v.ultima) : "");
          sello(v);
          var titulo = v.art.querySelector(".aviso__titulo");
          var li = document.createElement("li");
          li.innerHTML = '<a class="avisos-archivo__enlace" href="#' + escapar(v.art.id) + '">' +
            escapar(titulo ? titulo.textContent.trim() : v.art.id) +
            (v.ultima ? ' <span class="avisos-archivo__fecha">' + escapar(fechaBreve(v.ultima)) + "</span>" : "") + "</a>";
          listaArchivo.appendChild(li);
        });
        archivo.hidden = false;
      } else if (archivo && !registro) {
        archivo.hidden = true;
      }

      /* --- «Agregar a mi calendario», desde el registro --------------------- */
      Array.prototype.forEach.call(pagina.querySelectorAll("[data-ics]"), function (b) {
        var art = b.closest(".aviso");
        var suyas = b.getAttribute("data-ics").split(/\s+/)
          .map(function (id) { return porId[id]; })
          .filter(function (e) { return e && e.estado !== "suspendida" && sigueEnPie(e, ahora); });
        if (!suyas.length) return;
        b.hidden = false;
        b.addEventListener("click", function () { descargarIcs(suyas, art ? art.id : suyas[0].id); });
      });

      /* --- El atajo a los cambios de horario y la cuenta regresiva -------- */
      if (registro) {
        pintarAtajoCambios(registro);
        pintarCuentaRegresiva(registro, ahora);
      }

      /* --- Los filtros ------------------------------------------------------ */
      var todos = r.vigentes;
      var filtro = "todo";
      var senalado = null;
      var cajaFiltros = pagina.querySelector(".filtros");
      var vacio = pagina.querySelector(".avisos-vacio");
      var botones = [];
      function tipo(v) { return v.art.getAttribute("data-tipo-aviso") || ""; }
      var FILTROS = [["todo", "Todos"], ["celebracion", "Celebraciones"], ["campana", "Campañas"], ["inscripcion", "Inscripciones"]];
      if (cajaFiltros && todos.length > 1) {
        FILTROS.forEach(function (f) {
          var n = f[0] === "todo" ? todos.length : todos.filter(function (v) { return tipo(v) === f[0]; }).length;
          if (!n) return;
          var b = document.createElement("button");
          b.type = "button";
          b.className = "filtro";
          b.textContent = f[1] + " (" + n + ")";
          b.addEventListener("click", function () { filtro = f[0]; pintar(); });
          cajaFiltros.appendChild(b);
          botones.push([f[0], b]);
        });
        cajaFiltros.hidden = false;
      }
      function pintar() {
        botones.forEach(function (x) { x[1].setAttribute("aria-pressed", x[0] === filtro ? "true" : "false"); });
        var alguno = false;
        todos.forEach(function (v) {
          var ver = filtro === "todo" || tipo(v) === filtro;
          v.art.hidden = !ver;
          if (ver) alguno = true;
        });
        if (vacio) {
          vacio.textContent = todos.length ? "No hay avisos de este tipo por ahora." : "No hay avisos vigentes por ahora.";
          vacio.hidden = alguno;
        }
        ajustarFrases(lista);
      }
      pintar();
      window.addEventListener("resize", function () { ajustarFrases(lista); });

      /* --- Saltar a un aviso: desde la portada, la barra o un enlace ------ */
      var todosLosAvisos = r.vigentes.concat(r.pasados);
      function irA(id) {
        var v = null;
        todosLosAvisos.forEach(function (x) { if (x.art.id === id) v = x; });
        if (!v) return false;
        if (!v.pasado && filtro !== "todo" && tipo(v) !== filtro) { filtro = "todo"; pintar(); }
        if (v.pasado) v.art.hidden = false;
        if (senalado) senalado.classList.remove("aviso--senalado");
        senalado = v.art;
        v.art.classList.add("aviso--senalado");
        v.art.setAttribute("tabindex", "-1");
        v.art.scrollIntoView({ block: "start" });
        v.art.focus({ preventScroll: true });
        return true;
      }
      function desdeDireccion() {
        if (location.hash.length > 1) irA(decodeURIComponent(location.hash.slice(1)));
      }
      window.addEventListener("hashchange", desdeDireccion);
      document.addEventListener("click", function (ev) {
        var a = ev.target.closest && ev.target.closest('a[href^="#"]');
        if (!a || a.getAttribute("href").length < 2) return;
        var id = decodeURIComponent(a.getAttribute("href").slice(1));
        if (location.hash === "#" + id && irA(id)) ev.preventDefault();
      });
      desdeDireccion();
    }

    /* «En 3 días», a la derecha de las etiquetas, y lo mismo en la cabecera
       del detalle. */
    function cuenta(v, texto) {
      if (!texto) return;
      Array.prototype.forEach.call(v.art.querySelectorAll(".aviso__cuenta"), function (el) {
        el.textContent = texto;
        el.hidden = false;
      });
    }

    /* La fecha sobre la imagen: «DIC 8», «HASTA 22», «TODO AÑO». Es un
       dibujo de la fecha que ya está escrita en la tarjeta, así que no se
       lee en voz alta. */
    function sello(v) {
      var pieza = v.art.querySelector(".aviso__pieza");
      if (!pieza) return;
      var arriba, abajo, f;
      if (v.pasado) f = v.ultima;
      else if (v.proxima) f = v.proxima.fecha;
      else if (v.permanente) { arriba = "Todo"; abajo = "año"; }
      else if (v.art.hasAttribute("data-hasta")) { arriba = "Hasta"; abajo = String(fechaDe(v.ultima).getDate()); }
      if (f) { var d = fechaDe(f); arriba = MESES_BREVES[d.getMonth()]; abajo = String(d.getDate()); }
      if (!arriba) return;
      var el = document.createElement("span");
      el.className = "aviso__sello";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = '<span class="aviso__sello-arriba">' + escapar(arriba) + '</span><span class="aviso__sello-abajo">' + escapar(abajo) + "</span>";
      pieza.appendChild(el);
    }
  }

  /* La frase de una tarjeta pareja se corta en dos líneas, pero si el
     título y el cuándo ya ocupan dos cada uno no caben ni esas dos: el
     corte quedaría a media línea. Aquí se cuenta cuántas líneas enteras
     caben de verdad —dos, una o ninguna— y se cortan ahí. Entera se lee
     en el detalle. */
  function ajustarFrases(raiz) {
    Array.prototype.forEach.call(raiz.querySelectorAll(".aviso--plegable"), function (art) {
      var textos = art.querySelector(".aviso__textos");
      var frase = textos && textos.querySelector(".aviso__resumen");
      if (!frase || art.hidden) return;
      frase.style.display = "";
      frase.style.webkitLineClamp = "";
      var cabe = textos.getBoundingClientRect().bottom - frase.getBoundingClientRect().top;
      var linea = parseFloat(getComputedStyle(frase).lineHeight) || 24;
      var n = Math.min(2, Math.floor((cabe + 1) / linea));
      if (n <= 0) frase.style.display = "none";
      else frase.style.webkitLineClamp = String(n);
    });
  }

  /* Cuánto falta para un aviso vigente: «A las 07:00» si es hoy, «Mañana»,
     «En 3 días»; una campaña cuenta lo que le queda, «Quedan 17 días», y
     el 1 % es «Permanente». */
  function cuantoFalta(v, ahora) {
    if (v.permanente) return "Permanente";
    var hoy = numeroDia(ahora.fecha);
    if (v.proxima) {
      var d = numeroDia(v.proxima.fecha) - hoy;
      if (d <= 0) return v.proxima.hora ? "A las " + v.proxima.hora : "Hoy";
      return d === 1 ? "Mañana" : "En " + d + " días";
    }
    if (v.art.hasAttribute("data-hasta") && v.ultima) {
      var q = numeroDia(v.ultima) - hoy;
      if (q <= 0) return "Último día";
      return q === 1 ? "Hasta mañana" : "Quedan " + q + " días";
    }
    return "";
  }

  /* La capa de detalle de una tarjeta de aviso.

     Sin JavaScript el detalle se ve entero debajo de lo breve, y no hay
     botón. Aquí se pliega y se le pone delante «Ver detalles +».

     **En el escritorio se abre en una ventana grande**, la misma pieza que
     la del reglamento y la del calendario (.detalle, .ventana__panel): la
     pieza arriba, a 720px, y debajo todo el aviso. Hasta el 5 de diciembre
     de 2026 era una capa blanca del tamaño de la tarjeta, y la parroquia
     pidió verlo en grande: en 420px la Caja Navideña había que leerla a
     trozos. El detalle se MUEVE a la ventana, no se copia —los botones de
     copiar, agregar y compartir siguen siendo los mismos—, y un comentario
     le guarda el sitio para devolverlo al cerrar. Escape, la equis,
     «Cerrar» o pinchar fuera la cierran y el foco vuelve al botón.

     **En el teléfono no es ventana**: con una sola columna no hay vecinas
     que mover, así que el detalle se abre debajo de lo breve, como pide el
     documento. Lo decide la misma consulta del CSS, al abrir; si cambia el
     ancho con la ventana abierta, se cierra. */
  var DETALLE_DEBAJO = "(max-width: 760px)";
  var ventanaAviso = null;
  function enVentana() { return !(window.matchMedia && window.matchMedia(DETALLE_DEBAJO).matches); }
  /* Una ventana grande vacía, la misma pieza que la del reglamento: la
     usan el detalle de los avisos y los cambios de horario de Horarios.
     Quien la abre deja en `cerrarActual` cómo devolver lo que metió. */
  function crearVentana(clase) {
    var v = document.createElement("div");
    v.className = "detalle ventana " + clase;
    v.setAttribute("role", "dialog");
    v.setAttribute("aria-modal", "true");
    v.innerHTML =
      '<div class="detalle__panel ventana__panel">' +
      '<button class="detalle__cerrar" type="button" aria-label="Cerrar">' +
      '<i class="ico" aria-hidden="true"><svg><use href="#i-x"></use></svg></i></button>' +
      '<div class="ventana__cuerpo"></div>' +
      "</div>";
    document.body.appendChild(v);
    var w = {
      raiz: v,
      panel: v.querySelector(".ventana__panel"),
      cuerpo: v.querySelector(".ventana__cuerpo"),
      cerrarActual: null,
      cerrar: function () { if (w.cerrarActual) w.cerrarActual(); }
    };
    v.querySelector(".detalle__cerrar").addEventListener("click", w.cerrar);
    v.addEventListener("click", function (e) { if (e.target === v) w.cerrar(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && v.classList.contains("detalle--abierto")) w.cerrar();
    });
    return w;
  }
  function montarVentanaAviso() {
    if (ventanaAviso) return ventanaAviso;
    ventanaAviso = crearVentana("ventana--aviso");
    if (window.matchMedia) {
      var q = window.matchMedia(DETALLE_DEBAJO);
      if (q.addEventListener) q.addEventListener("change", ventanaAviso.cerrar);
      else if (q.addListener) q.addListener(ventanaAviso.cerrar);
    }
    return ventanaAviso;
  }

  function prepararDetalle(art) {
    var det = art.querySelector(".aviso__detalle");
    var cuerpo = art.querySelector(".aviso__cuerpo");
    var titulo = art.querySelector(".aviso__titulo");
    if (!det || !cuerpo || !titulo || !art.id) return;
    titulo.id = titulo.id || art.id + "-titulo";
    det.id = art.id + "-detalle";
    det.tabIndex = -1;

    /* La cabecera de la ventana repite el título y la frase entera, que en
       lo breve se cortan en dos líneas. En la ventana es su encabezado y
       el nombre del diálogo; debajo de la tarjeta, en el teléfono, no se
       enseña. */
    var cabeza = document.createElement("div");
    cabeza.className = "aviso__detalle-cabeza";
    cabeza.innerHTML = '<p class="aviso__detalle-rotulo"><span>Detalles</span><span class="aviso__cuenta" hidden></span></p>' +
      '<h2 class="aviso__detalle-titulo" id="' + art.id + '-detalle-titulo">' + escapar(titulo.textContent.trim()) + "</h2>";
    var frase = cuerpo.querySelector(".aviso__resumen");
    if (frase) cabeza.appendChild(frase.cloneNode(true));
    det.insertBefore(cabeza, det.firstChild);

    var cerrar = document.createElement("button");
    cerrar.type = "button";
    cerrar.className = "aviso__alternar aviso__alternar--cerrar";
    det.appendChild(cerrar);

    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "aviso__alternar";
    boton.textContent = "Ver detalles +";
    cuerpo.appendChild(boton);

    var img = art.querySelector(".aviso__imagen");
    var abierto = false, ancla = null, foto = null;

    function soltar() {
      var w = ventanaAviso;
      w.raiz.classList.remove("detalle--abierto");
      w.raiz.removeAttribute("aria-labelledby");
      w.cerrarActual = null;
      fondoQuieto(false);
      ancla.parentNode.insertBefore(det, ancla);
      ancla.parentNode.removeChild(ancla);
      ancla = null;
      if (foto) { foto.parentNode.removeChild(foto); foto = null; }
    }

    function abrir(si, enfocar) {
      var ventana = si && enVentana();
      if (!si && ancla) soltar();
      abierto = si && !ventana;
      art.classList.toggle("aviso--abierto", abierto);
      boton.textContent = abierto ? "Ver menos −" : "Ver detalles +";
      if (ventana) {
        boton.removeAttribute("aria-expanded");
        boton.removeAttribute("aria-controls");
        boton.setAttribute("aria-haspopup", "dialog");
        cerrar.textContent = "Cerrar";
        var w = montarVentanaAviso();
        if (w.cerrarActual) w.cerrarActual();
        ancla = document.createComment("aviso");
        det.parentNode.insertBefore(ancla, det);
        /* La pieza en grande, sin .ampliable: el clic ya tiene dueño, que
           es la ventana, y en 720px se ve entera. */
        if (img) {
          foto = img.cloneNode(false);
          foto.className = "ventana__pieza";
          foto.setAttribute("sizes", "720px");
          foto.removeAttribute("loading");
          w.cuerpo.appendChild(foto);
        }
        det.hidden = false;
        w.cuerpo.appendChild(det);
        w.raiz.setAttribute("aria-labelledby", art.id + "-detalle-titulo");
        w.cerrarActual = function () { abrir(false, true); };
        w.panel.scrollTop = 0;
        w.raiz.classList.add("detalle--abierto");
        fondoQuieto(true);
        enfocarPronto(w.raiz.querySelector(".detalle__cerrar"));
        return;
      }
      boton.removeAttribute("aria-haspopup");
      boton.setAttribute("aria-controls", det.id);
      boton.setAttribute("aria-expanded", si ? "true" : "false");
      cerrar.textContent = "Ver menos −";
      det.hidden = !si;
      if (enfocar && !si) boton.focus();
    }
    boton.addEventListener("click", function () { abrir(!abierto, true); });
    cerrar.addEventListener("click", function () { abrir(false, true); });
    art._abrirDetalle = abrir;
    art.classList.add("aviso--plegable");
    abrir(false, false);
  }

  /* La cuenta regresiva de la cabecera de Avisos: «Faltan 19 días para
     Nochebuena». Lee la actividad del calendario que lleva data-destacada
     y se apaga pasado su día. */
  function pintarCuentaRegresiva(registro, ahora) {
    var caja = document.querySelector(".avisos-cuenta");
    if (!caja) return;
    var hoy = numeroDia(ahora.fecha);
    var meta = null;
    registro.forEach(function (e) {
      if (e.destacada && numeroDia(e.fecha) >= hoy && (!meta || e.fecha < meta.fecha)) meta = e;
    });
    if (!meta) return;
    var d = numeroDia(meta.fecha) - hoy;
    var nombre = escapar(meta.destacada);
    caja.querySelector(".avisos-cuenta__texto").innerHTML =
      d === 0 ? "Hoy es <strong>" + nombre + "</strong>" :
      d === 1 ? "Mañana es <strong>" + nombre + "</strong>" :
      "Faltan <strong>" + d + " días</strong> para " + nombre;
    caja.hidden = false;
  }

  /* «sáb 19 dic»: la fecha corta de la vigencia y del archivo. */
  function fechaBreve(fecha) {
    var d = fechaDe(fecha);
    return DIAS_BREVES[(d.getDay() + 6) % 7] + " " + d.getDate() + " " + MESES_BREVES[d.getMonth()];
  }

  /* El atajo a los cambios de horario, a la derecha de los filtros de
     Avisos: «Cambios de horario en diciembre →». El mes sale de
     cambiosDelMes(), la misma función de Horarios y del calendario. */
  function pintarAtajoCambios(registro) {
    var atajo = document.querySelector(".avisos-barra__cambios");
    if (!atajo) return;
    var r = cambiosDelMes(registro, ahoraChile());
    atajo.innerHTML = "Cambios de horario en " + escapar(r.meses.join(" y ")) + ' <span aria-hidden="true">&rarr;</span>';
  }

  /* Lo largo de un aviso, plegado tras un botón. El título se queda como
     encabezado y el botón va dentro, que es como lo pide el patrón de
     acordeón: el lector de pantalla oye el título y el estado. */
  function iniciarDesplegables(raiz) {
    var n = 0;
    Array.prototype.forEach.call(raiz.querySelectorAll(".desplegable"), function (d) {
      var titulo = d.querySelector(".desplegable__titulo");
      var cuerpo = d.querySelector(".desplegable__cuerpo");
      if (!titulo || !cuerpo || titulo.querySelector("button")) return;
      n += 1;
      cuerpo.id = cuerpo.id || "desplegable-" + n;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "desplegable__boton";
      b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-controls", cuerpo.id);
      b.innerHTML = "<span>" + titulo.innerHTML + '</span><span class="desplegable__signo" aria-hidden="true">+</span>';
      titulo.innerHTML = "";
      titulo.appendChild(b);
      cuerpo.hidden = true;
      b.addEventListener("click", function () { abrir(!(b.getAttribute("aria-expanded") === "true")); });
      d._abrir = abrir;
      function abrir(si) {
        b.setAttribute("aria-expanded", si ? "true" : "false");
        b.querySelector(".desplegable__signo").textContent = si ? "−" : "+";
        cuerpo.hidden = !si;
      }
    });
  }

  /* «Copiar datos de transferencia»: copia la tabla como texto, una línea
     por dato. Si el navegador no deja copiar, abre el desplegable para que
     se vean y se puedan copiar a mano. */
  function activarCopiar(raiz) {
    Array.prototype.forEach.call(raiz.querySelectorAll("[data-copiar]"), function (b) {
      var tabla = document.getElementById(b.getAttribute("data-copiar"));
      if (!tabla) return;
      b.hidden = false;
      b.addEventListener("click", function () {
        var lineas = [];
        Array.prototype.forEach.call(tabla.querySelectorAll("dt"), function (dt) {
          var dd = dt.nextElementSibling;
          if (dd) lineas.push(dt.textContent.trim() + ": " + dd.textContent.replace(/\s+/g, " ").trim());
        });
        copiarEnlace(lineas.join("\n")).then(function () {
          anunciar(b, b.getAttribute("data-copiado") || "Datos copiados");
        }, function () {
          var d = tabla.closest(".desplegable");
          if (d && d._abrir) d._abrir(true);
          tabla.scrollIntoView({ block: "center" });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Compartir
     La función de compartir del teléfono (Web Share API) con el enlace, el
     título y la fecha. Si el navegador no la tiene, copia el enlace y lo
     dice: «Enlace copiado». El botón nace con hidden y solo se enseña aquí,
     así que sin JavaScript no queda un botón que no hace nada.
     ------------------------------------------------------------------------ */
  function activarCompartir(raiz) {
    Array.prototype.forEach.call(raiz.querySelectorAll("[data-compartir]"), function (b) {
      b.hidden = false;
      if (b.getAttribute("data-listo")) return;
      b.setAttribute("data-listo", "1");
      b.addEventListener("click", function () { compartir(b); });
    });
  }

  function compartir(b) {
    var url = new URL(b.getAttribute("data-compartir"), location.href).href;
    var tarjeta = b.closest("article");
    function de(sel) {
      var el = tarjeta && tarjeta.querySelector(sel);
      return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    }
    var titulo = b.getAttribute("data-titulo") || de(".aviso-inicio__titulo") || document.title;
    var texto = b.getAttribute("data-texto") ||
      [de(".aviso-inicio__fecha"), de(".aviso-inicio__dato")].filter(Boolean).join(" · ");
    if (navigator.share) {
      navigator.share({ title: titulo, text: texto ? titulo + " · " + texto : titulo, url: url })
        .catch(function () { /* el visitante cerró el panel */ });
      return;
    }
    copiarEnlace(url).then(function () {
      anunciar(b, "Enlace copiado");
    }, function () {
      // Último recurso. Hay navegadores incrustados que no tienen prompt()
      // y lanzan un error: ahí no queda nada más que hacer en silencio.
      try { window.prompt("Copia este enlace:", url); } catch (e) { /* nada */ }
    });
  }

  function copiarEnlace(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(url);
    return new Promise(function (bien, mal) {
      var t = document.createElement("textarea");
      t.value = url;
      t.setAttribute("readonly", "");
      t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(t);
      if (ok) { bien(); } else { mal(); }
    });
  }

  /* El botón dice «Enlace copiado» un momento y vuelve; el lector de
     pantalla lo oye por una región viva, que es una sola para toda la
     página. */
  var regionViva = null;
  function anunciar(b, texto) {
    if (!regionViva) {
      regionViva = document.createElement("p");
      regionViva.className = "solo-lectores";
      regionViva.setAttribute("aria-live", "polite");
      document.body.appendChild(regionViva);
    }
    regionViva.textContent = "";
    // El visto del botón no se lee: el lector diría «marca de verificación».
    setTimeout(function () { regionViva.textContent = texto.replace(/^\u2713\s*/, ""); }, 50);
    if (!b.getAttribute("data-rotulo")) b.setAttribute("data-rotulo", b.textContent);
    b.textContent = texto;
    clearTimeout(b._vuelta);
    b._vuelta = setTimeout(function () { b.textContent = b.getAttribute("data-rotulo"); }, 2500);
  }

  /* ------------------------------------------------------------------------
     9. La fecha de hoy en la caja del Evangelio
     Con la hora de La Serena, no la del visitante. Si el JavaScript no corre
     se queda «Lecturas de hoy», que también es verdad.
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     Horarios: la caja «Cambios de horario en {mes}»
     Lee el mismo registro que la barra, así que los dos dicen siempre lo
     mismo. Entra todo lo que tiene data-estado y sigue en pie, del mes en
     curso, más lo de los próximos 14 días aunque caiga en el mes siguiente:
     entonces el título nombra los dos meses.

     Las entradas repetidas —las tres Misas de Aguinaldo— son una sola fila,
     «Sáb 5, 12 y 19 dic», igual que en la portada.

     Sin JavaScript la caja enseña un enlace al calendario, que es donde está
     el dato. Si el registro no llega, se queda así.

     **Si hay cambios, la caja se abre en una ventana** desde el 5 de
     diciembre de 2026, a pedido de la parroquia: en la página queda una
     franja dorada, «Cambios de horario en diciembre · Ver cambios», y la
     caja entera se MUEVE a la ventana al pulsarla y vuelve al cerrar. Si
     no hay cambios no hay ventana: la caja se queda en la página diciendo
     que rige el horario habitual, que es una línea. Los enlaces
     #cambios y #cambio-<id> abren la ventana (`irAlCambio()`).
     ------------------------------------------------------------------------ */
  var abrirCambios = null;
  function iniciarCambios() {
    var caja = document.getElementById("cambios");
    if (!caja) return;
    var pedido = leerRegistro();
    if (!pedido) return;
    pedido.then(function (lista) {
      var ahora = ahoraChile();
      var c = cambiosDelMes(lista, ahora);
      var cambios = c.cambios, grupos = c.grupos;
      caja.querySelector(".cambios__titulo").textContent = "Cambios de horario en " + c.meses.join(" y ");

      /* «actualizado el…» solo si Secretaría dejó fecha. Sin ella no se dice
         que está validado: sería afirmar algo que nadie ha confirmado. */
      var validado = cambios.map(function (e) { return e.validado; })
        .filter(function (v) { return /^\d{4}-\d{2}-\d{2}$/.test(v); }).sort().pop();
      var sello = caja.querySelector(".cambios__validado");
      if (validado && sello) {
        var v = fechaDe(validado);
        sello.textContent = "Validado por Secretaría · actualizado el " + v.getDate() + " de " + MESES[v.getMonth()];
        sello.hidden = false;
      }

      caja.querySelector(".cambios__lista").innerHTML = grupos.length
        ? grupos.map(function (g) { return filaCambio(g, ahora); }).join("")
        : '<p class="cambios__vacio">Este mes no hay cambios: rige el horario habitual.</p>';
      var leyenda = caja.querySelector(".cambios__leyenda");
      if (leyenda) leyenda.hidden = !grupos.length;

      if (grupos.length) montarBotonCambios(caja, c);
      irAlCambio();
      window.addEventListener("hashchange", irAlCambio);
    }, function () { /* se queda el enlace al calendario */ });
  }

  function montarBotonCambios(caja, c) {
    var boton = document.querySelector(".cambios-boton");
    if (!boton) return;
    var n = c.grupos.length;
    boton.querySelector(".cambios-boton__titulo").textContent = "Cambios de horario en " + c.meses.join(" y ");
    boton.querySelector(".cambios-boton__resumen").textContent = n === 1
      ? "Hay un cambio al horario habitual de Misa."
      : "Hay " + n + " cambios al horario habitual de Misa.";
    var hoy = c.cambios.some(function (e) { return e.fecha === ahoraChile().fecha; });
    var etiqueta = boton.querySelector(".cambios-boton__hoy");
    if (etiqueta) etiqueta.hidden = !hoy;
    var w = null, ancla = null;
    function cerrar() {
      w.raiz.classList.remove("detalle--abierto");
      w.cerrarActual = null;
      fondoQuieto(false);
      ancla.parentNode.insertBefore(caja, ancla);
      ancla.parentNode.removeChild(ancla);
      ancla = null;
      caja.hidden = true;
      boton.focus();
    }
    abrirCambios = function (sinFoco) {
      if (!w) w = crearVentana("ventana--cambios");
      if (!ancla) {
        ancla = document.createComment("cambios");
        caja.parentNode.insertBefore(ancla, caja);
        caja.hidden = false;
        w.cuerpo.appendChild(caja);
        w.raiz.setAttribute("aria-labelledby", "titulo-cambios");
        w.cerrarActual = cerrar;
        w.panel.scrollTop = 0;
        w.raiz.classList.add("detalle--abierto");
        fondoQuieto(true);
      }
      if (!sinFoco) enfocarPronto(w.raiz.querySelector(".detalle__cerrar"));
    };
    boton.addEventListener("click", function () { abrirCambios(); });
    // Hasta aquí la caja se veía en la página: solo se esconde cuando ya
    // hay ventana que la enseñe.
    caja.hidden = true;
    boton.hidden = false;
  }

  /* Lo que cuenta como cambio del mes, para Horarios y para el Calendario:
     lo que tiene data-estado y sigue en pie, del mes en curso, más lo de
     los próximos 14 días aunque caiga en el siguiente. Las entradas
     repetidas —las Misas de Aguinaldo— van juntas. */
  function cambiosDelMes(lista, ahora) {
    var hoy = numeroDia(ahora.fecha);
    var mes = ahora.fecha.slice(0, 7);
    var cambios = lista.filter(function (e) {
      return PRIORIDAD.hasOwnProperty(e.estado) && sigueEnPie(e, ahora) &&
        (e.fecha.slice(0, 7) === mes || numeroDia(e.fecha) - hoy <= 14);
    });
    var grupos = [], porClave = {};
    cambios.forEach(function (e) {
      var clave = [e.estado, e.titulo, e.horaTexto, e.lugar, e.nota].join("|");
      if (porClave[clave]) { porClave[clave].push(e); return; }
      porClave[clave] = [e];
      grupos.push(porClave[clave]);
    });
    var meses = [MESES[+mes.slice(5, 7) - 1]];
    cambios.forEach(function (e) {
      var m = MESES[+e.fecha.slice(5, 7) - 1];
      if (meses.indexOf(m) === -1) meses.push(m);
    });
    return { cambios: cambios, grupos: grupos, meses: meses };
  }

  function fechaCambio(g) {
    var d = fechaDe(g[0].fecha), ultimo = fechaDe(g[g.length - 1].fecha);
    var texto = g.length > 1 ? tambienTexto(g)
      : DIAS_BREVES[(d.getDay() + 6) % 7] + " " + d.getDate();
    return texto.charAt(0).toUpperCase() + texto.slice(1) + " " + MESES_BREVES[ultimo.getMonth()];
  }

  function filaCambio(g, ahora) {
    var e = g[0];
    var rotulo = ROTULO_ESTADO[e.estado];
    var hoy = g.some(function (x) { return x.fecha === ahora.fecha; });
    /* Una suspendida dice primero qué pasa y después por qué, como en la
       barra: el título es la causa y, leído solo, parece la fiesta la que se
       suspende. */
    var titulo, dato = [], nota = "";
    if (e.estado === "suspendida" && e.nota) {
      titulo = e.nota.replace(/\.$/, "");
      dato.push(e.titulo);
    } else {
      titulo = e.titulo;
      if (!e.templos.length) {
        if (e.horaTexto) dato.push(e.horaTexto);
        if (e.lugar) dato.push(e.lugar);
      }
      nota = e.nota;
    }
    var templos = "";
    if (e.templos.length) {
      templos = '<ol class="cambio__templos">' + e.templos.map(function (t) {
        var lugar = t.href
          ? '<a class="enlace-lugar" href="' + escapar(t.href) + '">' + escapar(t.lugar) + "</a>"
          : escapar(t.lugar);
        return "<li><strong>" + escapar(t.hora) + "</strong> " + lugar + "</li>";
      }).join("") + "</ol>";
    }
    var ids = g.map(function (x) { return x.id; }).join(" ");
    return '<article class="cambio" id="cambio-' + escapar(e.id) + '" data-ids="' + escapar(ids) + '">' +
      '<p class="cambio__fecha">' + fechaCambio(g) + "</p>" +
      '<div class="cambio__cuerpo">' +
        '<h3 class="cambio__titulo"><a href="calendario.html#' + escapar(e.id) + '">' + escapar(titulo) + "</a></h3>" +
        (dato.length ? '<p class="cambio__dato">' + escapar(dato.join(" · ")) + "</p>" : "") +
        (nota ? '<p class="cambio__nota">' + escapar(nota) + "</p>" : "") +
        templos +
      "</div>" +
      '<p class="cambio__estados">' +
        (hoy ? '<span class="estado estado--hoy">Hoy</span>' : "") +
        (rotulo ? '<span class="estado estado--' + e.estado + '">' + rotulo + "</span>" : "") +
      "</p></article>";
  }

  /* La barra manda aquí con #cambio-<id>. La fila la dibuja el JavaScript
     después de cargar, así que el navegador no la encuentra solo: se busca
     a mano, también entre las fechas agrupadas de una misma fila. Si ya
     pasó, se queda en la caja, que dice qué rige ahora. */
  function irAlCambio() {
    if (location.hash === "#cambios" && abrirCambios) { abrirCambios(); return; }
    var m = /^#cambio-(.+)$/.exec(location.hash);
    if (!m) return;
    var id = decodeURIComponent(m[1]);
    if (abrirCambios) abrirCambios(true);
    var filas = document.querySelectorAll(".cambio");
    var destino = null;
    Array.prototype.forEach.call(filas, function (f) {
      f.classList.remove("cambio--senalado");
      if (!destino && (" " + f.getAttribute("data-ids") + " ").indexOf(" " + id + " ") !== -1) destino = f;
    });
    if (destino) {
      destino.classList.add("cambio--senalado");
      destino.setAttribute("tabindex", "-1");
      // Dos cuadros, como enfocarPronto(): recién abierta, la ventana
      // sigue en visibility: hidden y el navegador ignora el foco.
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          destino.scrollIntoView({ block: "center" });
          destino.focus({ preventScroll: true });
        });
      });
    } else if (abrirCambios) {
      abrirCambios();
    } else {
      document.getElementById("cambios").scrollIntoView({ block: "start" });
    }
  }

  /* ------------------------------------------------------------------------
     Horarios: el horario habitual por día
     **No tiene datos propios.** Las Misas salen de la rejilla por templo
     (data-dias en cada .caja-horario__misa) y lo demás de las tres cajas de
     Confesiones, Adoración y Secretaría (data-otro y data-dias). Así un
     horario se escribe una sola vez en la página.

     La sección nace con hidden y solo se enseña cuando esto ha podido
     armarla: sin JavaScript la rejilla por templo dice lo mismo.

     Abre en el día de hoy en La Serena. Si ese día de esta semana tiene un
     cambio en el registro, lo anuncia encima de las tarjetas.
     ------------------------------------------------------------------------ */
  var CLAVES_DIAS = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"];

  function iniciarPorDia() {
    var seccion = document.querySelector(".por-dia");
    if (!seccion) return;

    var misas = {}, otros = {};
    CLAVES_DIAS.forEach(function (d) { misas[d] = []; otros[d] = []; });

    Array.prototype.forEach.call(document.querySelectorAll(".caja-horario__misa[data-dias]"), function (m) {
      var enlace = m.closest(".caja-horario").querySelector(".caja-horario__enlace");
      var hora = m.querySelector(".caja-horario__hora");
      if (!enlace || !hora) return;
      var misa = { hora: normalHora(hora.textContent.trim()), lugar: enlace.textContent.trim(),
                   href: enlace.getAttribute("href") };
      m.getAttribute("data-dias").split(/\s+/).forEach(function (d) { if (misas[d]) misas[d].push(misa); });
    });
    CLAVES_DIAS.forEach(function (d) {
      // sort no es estable en todos los navegadores: el orden de la rejilla desempata.
      misas[d] = misas[d].map(function (x, i) { return [x, i]; })
        .sort(function (a, b) { return a[0].hora < b[0].hora ? -1 : a[0].hora > b[0].hora ? 1 : a[1] - b[1]; })
        .map(function (x) { return x[0]; });
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-otro]"), function (caja) {
      var nombre = caja.getAttribute("data-otro");
      var cerrada = caja.getAttribute("data-cerrada");
      var porDia = {};
      Array.prototype.forEach.call(caja.querySelectorAll(".acceso__horario[data-dias]"), function (h) {
        var hora = h.querySelector(".acceso__hora");
        if (!hora) return;
        var texto = textoHoras(hora);
        h.getAttribute("data-dias").split(/\s+/).forEach(function (d) { porDia[d] = texto; });
      });
      CLAVES_DIAS.forEach(function (d) {
        if (porDia[d]) otros[d].push({ que: nombre, cuando: porDia[d] });
        else if (cerrada) otros[d].push({ que: nombre, cuando: cerrada, cerrada: true });
      });
    });

    var grupo = seccion.querySelector(".dias");
    var botones = CLAVES_DIAS.map(function (d, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dia";
      var largo = DIAS_LARGOS[i].charAt(0).toUpperCase() + DIAS_LARGOS[i].slice(1);
      b.innerHTML = '<span class="dia__largo">' + largo + '</span><span class="dia__corto" aria-hidden="true">' +
        DIAS_CORTOS[i] + "</span>";
      b.addEventListener("click", function () { pintar(i); });
      grupo.appendChild(b);
      return b;
    });

    var registro = null;
    var ahora = ahoraChile();
    var hoyIndice = (fechaDe(ahora.fecha).getDay() + 6) % 7;
    var elegido = hoyIndice;

    function pintar(i) {
      elegido = i;
      botones.forEach(function (b, j) { b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
      Array.prototype.forEach.call(seccion.querySelectorAll("[data-dia-nombre]"), function (n) {
        n.textContent = DIAS_LARGOS[i];
      });
      var d = CLAVES_DIAS[i];
      seccion.querySelector("[data-dia-misas]").innerHTML = misas[d].length
        ? misas[d].map(function (m) {
            return '<li><strong class="tarjeta-dia__hora">' + m.hora + "</strong>" +
              '<a class="enlace-lugar" href="' + escapar(m.href) + '">' + escapar(m.lugar) + "</a></li>";
          }).join("")
        : '<li class="tarjeta-dia__vacio">No hay Misa este día en la parroquia ni en las capillas.</li>';
      seccion.querySelector("[data-dia-otros]").innerHTML = otros[d].map(function (o) {
        return '<li><strong class="tarjeta-dia__que">' + escapar(o.que) + "</strong>" +
          '<span' + (o.cerrada ? ' class="tarjeta-dia__cerrada"' : "") + ">" + escapar(o.cuando) + "</span></li>";
      }).join("");
      pintarAviso();
    }

    /* El cambio de ESTA semana para el día elegido: de hoy a seis días más. */
    function pintarAviso() {
      var aviso = seccion.querySelector(".por-dia__aviso");
      if (!aviso) return;
      var faltan = (elegido - hoyIndice + 7) % 7;
      var esos = (registro || []).filter(function (e) {
        return PRIORIDAD.hasOwnProperty(e.estado) && numeroDia(e.fecha) - numeroDia(ahora.fecha) === faltan &&
          sigueEnPie(e, ahora);
      });
      if (!esos.length) { aviso.hidden = true; aviso.innerHTML = ""; return; }
      aviso.innerHTML = esos.map(function (e) {
        var d = fechaDe(e.fecha);
        var cuando = faltan === 0 ? "Hoy" : "Este " + DIAS_LARGOS[elegido] + " " + d.getDate();
        var texto = (e.estado === "suspendida" && e.nota)
          ? e.nota.replace(/\.$/, "") + " · " + e.titulo
          : e.titulo + (datoDe(e) ? " · " + datoDe(e) : "");
        var rotulo = ROTULO_ESTADO[e.estado];
        return '<p class="por-dia__cambio">' +
          (rotulo ? '<span class="estado estado--' + e.estado + '">' + rotulo + "</span> " : "") +
          "<strong>" + cuando + ":</strong> " + escapar(texto) + ". " +
          '<a href="#cambio-' + escapar(e.id) + '">Ver el cambio</a></p>';
      }).join("");
      aviso.hidden = false;
    }

    pintar(elegido);
    seccion.hidden = false;

    var pedido = leerRegistro();
    if (pedido) pedido.then(function (lista) { registro = lista; pintarAviso(); }, function () {});
  }

  /* «10:00 a 13:00 hrs.<br>16:00 a 19:00 hrs.» → «10:00 a 13:00 · 16:00 a 19:00 hrs.» */
  function textoHoras(el) {
    var tramos = el.innerHTML.split(/<br\s*\/?>/i).map(function (t) {
      return t.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    }).filter(Boolean);
    return tramos.map(function (t, i) {
      return i < tramos.length - 1 ? t.replace(/\s*hrs\.$/, "") : t;
    }).join(" · ");
  }

  function iniciarFechaHoy() {
    var caja = document.querySelector("[data-fecha-hoy]");
    if (!caja) return;
    var d = fechaDe(ahoraChile().fecha);
    var dia = DIAS_LARGOS[(d.getDay() + 6) % 7];
    caja.textContent = dia.charAt(0).toUpperCase() + dia.slice(1) + " " +
      d.getDate() + " de " + MESES[d.getMonth()];
  }

  /* ------------------------------------------------------------------------
     Nuestra historia: el templo ayer y hoy
     Sin JavaScript son dos fotos lado a lado. Aquí se superponen
     (.comparador--vivo), se enseña el deslizador, que nace con hidden, y su
     valor se escribe en --corte, que recorta la foto de los ochenta. Se puede
     arrastrar también sobre la foto; el deslizador es el control de
     verdad, el que se alcanza con el teclado y lee el lector de pantalla.
     ------------------------------------------------------------------------ */
  function iniciarComparador() {
    var fig = document.querySelector(".comparador");
    if (!fig) return;
    var marco = fig.querySelector(".comparador__marco");
    var control = fig.querySelector(".comparador__control");
    var rango = document.getElementById("comparar");
    if (!marco || !control || !rango) return;

    function poner(v) { marco.style.setProperty("--corte", v + "%"); }
    fig.classList.add("comparador--vivo");
    control.hidden = false;
    poner(rango.value);
    rango.addEventListener("input", function () { poner(rango.value); });

    var arrastrando = false;
    function desde(e) {
      var r = marco.getBoundingClientRect();
      var v = Math.round(Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100)));
      rango.value = v;
      poner(v);
    }
    marco.addEventListener("pointerdown", function (e) {
      arrastrando = true;
      if (marco.setPointerCapture) marco.setPointerCapture(e.pointerId);
      desde(e);
    });
    marco.addEventListener("pointermove", function (e) { if (arrastrando) desde(e); });
    marco.addEventListener("pointerup", function () { arrastrando = false; });
    marco.addEventListener("pointercancel", function () { arrastrando = false; });
  }

  /* ------------------------------------------------------------------------
     Comunidades: ¿qué día quieres ir a Misa?
     Desde el 5 de diciembre de 2026, con el punto 21 del documento de
     cambios. Cada ficha dice sus días en data-dias (semana, sab, dom). La
     parroquia no se esconde nunca: se le resalta la casilla del día. Sin
     JavaScript el filtro no aparece —nace con hidden— y se ven las siete.
     ------------------------------------------------------------------------ */
  function iniciarComunidades() {
    var caja = document.querySelector(".filtro-dias");
    var sede = document.getElementById("cap-parroquia");
    var rotulo = document.getElementById("comunidades-rotulo");
    if (!caja || !sede || !rotulo) return;
    var botones = caja.querySelectorAll(".filtro[data-dia]");
    var fichas = document.querySelectorAll(".ficha-comunidad[data-dias]");
    var casillas = sede.querySelectorAll(".sede__misa[data-dias]");
    var ROTULO = {
      todos: "Santuario y capillas",
      semana: "De martes a viernes, solo hay Misa en la parroquia",
      sab: "Santuario y capillas con Misa el sábado",
      dom: "Santuario y capillas con Misa el domingo"
    };
    function tiene(el, dia) {
      return (" " + el.getAttribute("data-dias") + " ").indexOf(" " + dia + " ") >= 0;
    }
    function elegir(dia) {
      Array.prototype.forEach.call(botones, function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-dia") === dia ? "true" : "false");
      });
      Array.prototype.forEach.call(fichas, function (f) {
        f.hidden = dia !== "todos" && !tiene(f, dia);
      });
      Array.prototype.forEach.call(casillas, function (c) {
        c.classList.toggle("sede__misa--elegida", dia !== "todos" && tiene(c, dia));
      });
      rotulo.textContent = ROTULO[dia] || ROTULO.todos;
    }
    Array.prototype.forEach.call(botones, function (b) {
      b.addEventListener("click", function () { elegir(b.getAttribute("data-dia")); });
    });

    // Un enlace a una ficha que el filtro escondió vuelve a «Todos»: el
    // enlace siempre llega, como en el calendario.
    window.addEventListener("hashchange", function () {
      var id = decodeURIComponent(location.hash.slice(1));
      var destino = id && document.getElementById(id);
      if (destino && destino.hidden) {
        elegir("todos");
        destino.scrollIntoView();
      }
    });

    caja.hidden = false;
    var invitacion = document.querySelector(".comunidades__invitacion");
    if (invitacion) invitacion.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Aviso emergente de la portada (Caja Navideña)
     Se abre 1,2 s después de entrar, una vez por visita (sessionStorage).
     «No volver a mostrar» lo apaga en ese navegador (localStorage). Se
     cierra con la equis, «Cerrar», Escape o pinchando fuera, y el foco
     vuelve a donde estaba. Pasado data-hasta no sale más. Dentro lleva dos
     pestañas —armar la caja o transferir— y un botón de copiar por dato.
     ------------------------------------------------------------------------ */
  function iniciarEmergente() {
    var caja = document.querySelector(".emergente");
    if (!caja) return;
    var hasta = caja.getAttribute("data-hasta");
    if (hasta && ahoraChile().fecha > hasta) return;
    var clave = "lourdes:" + (caja.getAttribute("data-clave") || "emergente");
    function leer(almacen, k) { try { return window[almacen].getItem(k); } catch (e) { return null; } }
    function guardar(almacen, k) { try { window[almacen].setItem(k, "1"); } catch (e) { /* navegación privada */ } }
    if (leer("localStorage", clave + ":ocultar") || leer("sessionStorage", clave + ":visto")) return;

    // Cuelga de <body>, fuera de .pagina: si no, el inert del fondo la
    // dejaría también a ella sin teclado ni lector de pantalla.
    document.body.appendChild(caja);
    var abierta = false, antes = null;

    // Pestañas: clic, y flechas / Inicio / Fin con el teclado.
    var pestanas = [].slice.call(caja.querySelectorAll('[role="tab"]'));
    function elegir(tab, conFoco) {
      pestanas.forEach(function (t) {
        var si = t === tab;
        t.setAttribute("aria-selected", si ? "true" : "false");
        t.tabIndex = si ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !si;
      });
      if (conFoco) tab.focus();
    }
    pestanas.forEach(function (t, n) {
      t.addEventListener("click", function () { elegir(t); });
      t.addEventListener("keydown", function (e) {
        var otra = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") otra = pestanas[(n + 1) % pestanas.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") otra = pestanas[(n - 1 + pestanas.length) % pestanas.length];
        else if (e.key === "Home") otra = pestanas[0];
        else if (e.key === "End") otra = pestanas[pestanas.length - 1];
        if (otra) { e.preventDefault(); elegir(otra, true); }
      });
    });

    // Copiar un dato. Sin portapapeles los botones no aparecen: el dato
    // sigue a la vista para copiarlo a mano.
    var aviso = caja.querySelector(".emergente__copiado");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      [].forEach.call(caja.querySelectorAll(".emergente__copiar"), function (b) {
        b.hidden = false;
        var icono = b.querySelector("use");
        var espera = null;
        b.addEventListener("click", function () {
          navigator.clipboard.writeText(b.getAttribute("data-valor")).then(function () {
            var nombre = b.getAttribute("data-nombre");
            aviso.textContent = "Listo, " + nombre + " quedó copiado.";
            b.classList.add("emergente__copiar--hecho");
            icono.setAttribute("href", "#i-check");
            clearTimeout(espera);
            espera = setTimeout(function () {
              b.classList.remove("emergente__copiar--hecho");
              icono.setAttribute("href", "#i-copy");
              if (aviso.textContent.indexOf(nombre) > -1) aviso.textContent = "";
            }, 2000);
          }, function () { /* sin permiso: el dato sigue a la vista */ });
        });
      });
    }

    function alTeclear(e) { if (e.key === "Escape") cerrar(); }
    function cerrar(noVolver) {
      if (!abierta) return;
      abierta = false;
      if (noVolver) guardar("localStorage", clave + ":ocultar");
      caja.classList.remove("emergente--visible");
      fondoQuieto(false);
      document.removeEventListener("keydown", alTeclear);
      setTimeout(function () { caja.hidden = true; }, 300);
      // Si se abrió desde la caja flotante, esa ya se fue: el foco no tiene
      // adónde volver y se queda donde lo deje el navegador.
      if (antes && antes !== document.body && antes.focus && antes.offsetParent) antes.focus({ preventScroll: true });
    }
    function abrir() {
      if (abierta) return;
      abierta = true;
      antes = document.activeElement;
      caja.hidden = false;
      // Se fuerza el cálculo antes de la clase para que la transición
      // arranque, y todo va en el mismo paso, sin requestAnimationFrame:
      // en una pestaña de fondo ese cuadro no llega, y la página quedaba
      // inert detrás de un velo transparente.
      void caja.offsetWidth;
      caja.classList.add("emergente--visible");
      fondoQuieto(true);
      document.addEventListener("keydown", alTeclear);
      caja.querySelector(".emergente__cerrar").focus({ preventScroll: true });
    }

    // La caja flotante: no es un diálogo, así que no se lleva el foco ni
    // detiene la página. Escape la cierra solo si el foco está dentro.
    var anuncio = document.querySelector(".anuncio");
    function mostrarAnuncio() {
      anuncio.hidden = false;
      void anuncio.offsetWidth;
      anuncio.classList.add("anuncio--visible");
      document.body.classList.add("anuncio-abierto");
    }
    function quitarAnuncio() {
      anuncio.classList.remove("anuncio--visible");
      document.body.classList.remove("anuncio-abierto");
      setTimeout(function () { anuncio.hidden = true; }, 300);
    }
    if (anuncio) {
      anuncio.querySelector(".anuncio__cerrar").addEventListener("click", quitarAnuncio);
      anuncio.querySelector(".anuncio__boton").addEventListener("click", function () {
        abrir();
        quitarAnuncio();
      });
      anuncio.addEventListener("keydown", function (e) { if (e.key === "Escape") quitarAnuncio(); });
    }

    caja.querySelector(".emergente__cerrar").addEventListener("click", function () { cerrar(); });
    caja.querySelector(".emergente__cerrar-texto").addEventListener("click", function () { cerrar(); });
    caja.querySelector(".emergente__no-mostrar").addEventListener("click", function () { cerrar(true); });
    // Pinchar en el velo, fuera del recuadro. Con mousedown y no click: si
    // se arrastra una selección desde dentro y se suelta fuera, no cierra.
    caja.addEventListener("mousedown", function (e) { if (e.target === caja) cerrar(); });

    // Sin caja flotante en la página, el emergente se abre solo, como antes.
    setTimeout(function () {
      guardar("sessionStorage", clave + ":visto");
      if (anuncio) mostrarAnuncio(); else abrir();
    }, 1200);
  }

  function iniciar() {
    iniciarMenu();
    iniciarPastorales();
    iniciarComparador();
    iniciarComunidades();
    iniciarCertificados();
    iniciarMenuFijo();
    iniciarMenuAlto();
    iniciarRevelado();
    iniciarVisor();
    iniciarVideos();
    iniciarVentanas();
    iniciarSacramentos();
    // Servicios: el reglamento de la sala velatoria se pliega.
    var servicios = document.querySelector(".servicios");
    if (servicios) iniciarDesplegables(servicios);
    // 1% a mi Iglesia: «Copiar todos los datos» de la cuenta.
    var transferir = document.getElementById("transferir");
    if (transferir) activarCopiar(transferir);
    iniciarCalendario();
    iniciarFranja();
    iniciarProximas();
    iniciarEmergente();
    iniciarAvisosInicio();
    iniciarAvisos();
    iniciarFechaHoy();
    iniciarCambios();
    iniciarPorDia();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
