/* ==========================================================================
   Parroquia Nuestra Señora de Lourdes · La Serena
   Único archivo de JavaScript del sitio.

   Hace tres cosas:
     1. Menú: desplegables en escritorio (CSS) y acordeón en móvil.
     2. Pastorales: muestra una categoría a la vez.
     3. Certificados: envía el formulario y muestra el estado de éxito.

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

    boton.addEventListener("click", function () {
      var abierto = lista.classList.toggle("menu__lista--abierta");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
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
      lista.classList.remove("menu__lista--abierta");
      boton.setAttribute("aria-expanded", "false");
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
     2. Pastorales: una categoría a la vez
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     Pastorales: el acordeón y el índice
     Antes esto escondía cuatro de las cinco categorías y enseñaba una. Ya no:
     las cinco se ven a la vez y el índice salta a cada una. Lo que hace ahora
     es montar el desplegable de cada pastoral.

     **El botón lo crea el JavaScript, y solo donde hay descripción.** De las
     29 pastorales, 22 no la tienen todavía, y una fila que se abre y no
     enseña nada es peor que una fila quieta. En el HTML no hay ningún botón
     y todo está a la vista: sin JavaScript la página se lee entera y no queda
     ningún control muerto, que es la misma red de seguridad del calendario y
     de las ventanas de contenido.
     ------------------------------------------------------------------------ */
  function iniciarPastorales() {
    var filas = document.querySelectorAll(".pastoral");
    if (!filas.length) return;

    Array.prototype.forEach.call(filas, function (fila, i) {
      var texto = fila.querySelector(".pastoral__texto");
      var nombre = fila.querySelector(".pastoral__nombre");
      if (!texto || !nombre) return;

      if (!texto.id) texto.id = "pastoral-" + (i + 1);
      var boton = document.createElement("button");
      boton.className = "pastoral__boton";
      boton.type = "button";
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-controls", texto.id);
      while (nombre.firstChild) boton.appendChild(nombre.firstChild);
      nombre.appendChild(boton);

      var flecha = document.createElement("i");
      flecha.className = "ico pastoral__flecha";
      flecha.setAttribute("aria-hidden", "true");
      flecha.innerHTML = '<svg><use href="#i-caret-down"></use></svg>';
      // Antes del texto, para que caiga en la primera fila de la rejilla.
      fila.insertBefore(flecha, texto);

      fila.classList.add("pastoral--abrible");
      texto.hidden = true;

      boton.addEventListener("click", function () {
        var abierto = boton.getAttribute("aria-expanded") === "true";
        boton.setAttribute("aria-expanded", abierto ? "false" : "true");
        texto.hidden = abierto;
      });
    });

    /* El índice marca en cuál categoría vas. `--acento` es el color de «dónde
       estás» y esto es exactamente eso. Se queda con la última categoría que
       cruzó la franja de arriba, así que la marca no parpadea al desplazarse
       entre dos. */
    var enlaces = document.querySelectorAll(".indice__enlace");
    var categorias = document.querySelectorAll(".categoria");
    if (!enlaces.length || !categorias.length) return;
    if (!("IntersectionObserver" in window)) return;

    function marcar(id) {
      Array.prototype.forEach.call(enlaces, function (a) {
        var activo = a.getAttribute("href") === "#" + id;
        a.classList.toggle("indice__enlace--activo", activo);
        if (activo) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    var vistas = [];
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        var i = vistas.indexOf(e.target.id);
        if (e.isIntersecting && i < 0) vistas.push(e.target.id);
        if (!e.isIntersecting && i >= 0) vistas.splice(i, 1);
      });
      if (!vistas.length) return;
      // La primera en orden de documento, no la última que avisó.
      var orden = Array.prototype.map.call(categorias, function (c) { return c.id; });
      vistas.sort(function (a, b) { return orden.indexOf(a) - orden.indexOf(b); });
      marcar(vistas[0]);
    }, { rootMargin: "-20% 0px -60% 0px" });

    Array.prototype.forEach.call(categorias, function (c) { obs.observe(c); });
  }

  /* ------------------------------------------------------------------------
     3. Certificados
     ------------------------------------------------------------------------ */
  function iniciarCertificados() {
    var form = document.getElementById("form-certificado");
    var exito = document.getElementById("certificado-enviado");
    if (!form || !exito) return;

    var aviso = form.querySelector(".formulario__aviso");
    var boton = form.querySelector("button[type=submit]");

    function mostrarAviso(texto) {
      if (!aviso) return;
      aviso.textContent = texto;
      aviso.hidden = false;
    }

    function mostrarExito() {
      form.hidden = true;
      var aparte = document.getElementById("aparte-certificados");
      if (aparte) aparte.hidden = true;
      exito.hidden = false;
      exito.setAttribute("tabindex", "-1");
      exito.focus();
      window.scrollTo(0, 0);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.reportValidity()) return;

      if (!ENDPOINT_CERTIFICADOS) {
        mostrarAviso(
          "El formulario todavía no está conectado al correo de la Secretaría. " +
          "Mientras tanto, escribe a secretariaplourdes@gmail.com o llama al +56 9 9280 3442."
        );
        return;
      }

      if (boton) { boton.disabled = true; boton.textContent = "Enviando…"; }

      fetch(ENDPOINT_CERTIFICADOS, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (r) {
          /* **No basta con que la respuesta sea 200.** FormSubmit contesta
             con éxito HTTP aunque la casilla no esté activada todavía, y en
             ese caso devuelve success:"false" con el motivo. Sin leer el
             cuerpo, la página diría «Solicitud enviada» y no habría llegado
             nada: el peor fallo posible en un formulario. */
          return r.json()
            .catch(function () { return {}; })
            .then(function (j) { return { ok: r.ok, datos: j }; });
        })
        .then(function (res) {
          if (!res.ok) throw new Error("http");
          if (res.datos && String(res.datos.success) === "false") {
            throw new Error(res.datos.message || "servicio");
          }
          mostrarExito();
        })
        .catch(function () {
          if (boton) { boton.disabled = false; boton.textContent = "Enviar solicitud"; }
          mostrarAviso(
            "No pudimos enviar la solicitud. Revisa tu conexión e inténtalo otra vez, " +
            "o escribe a secretariaplourdes@gmail.com."
          );
        });
    });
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
      ".acceso, .aviso-tarjeta, .ficha, .templo, .sacerdote, .lista-pastorales, .paso, .capilla, .banda-comunidad"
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
      img.src = foto.currentSrc || foto.src;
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
     7. Calendario del mes
     Lee <ol class="agenda" data-mes="AAAA-MM"> y dibuja la cuadrícula del mes
     en <div class="calendario">. La lista es la fuente: si esta función no
     corre, el mes se sigue leyendo entero como agenda. Por eso la cuadrícula
     nace oculta en el CSS y solo aparece cuando aquí se ha podido dibujar.
     ------------------------------------------------------------------------ */
  var DIAS_CORTOS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  var DIAS_LARGOS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
               "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  function iniciarCalendario() {
    var agenda = document.querySelector(".agenda[data-mes]");
    var rejilla = document.querySelector(".calendario");
    if (!agenda) return;

    var mes = agenda.getAttribute("data-mes") || "";
    var partes = mes.split("-");
    if (partes.length !== 2) return;
    var anio = parseInt(partes[0], 10);
    var numMes = parseInt(partes[1], 10) - 1;
    if (isNaN(anio) || isNaN(numMes) || numMes < 0 || numMes > 11) return;

    /* La cuadrícula va del día 1 al último del mes, salvo que data-desde
       mande empezar antes: el Adviento arranca el 29 de noviembre y partir
       el calendario el 1 de diciembre dejaba fuera el primer domingo, que es
       justamente el que abre el tiempo. data-desde solo puede tirar hacia
       atrás; el final lo fija siempre data-mes. */
    var inicio = new Date(anio, numMes, 1);
    var desde = (agenda.getAttribute("data-desde") || "").split("-");
    if (desde.length === 3) {
      var d = new Date(+desde[0], +desde[1] - 1, +desde[2]);
      if (!isNaN(d.getTime()) && d < inicio) inicio = d;
    }
    var fin = new Date(anio, numMes + 1, 0);

    /* --- Leer las actividades y ordenarlas por fecha y hora --------------- */
    var actos = [];
    Array.prototype.forEach.call(agenda.querySelectorAll(".actividad"), function (li, i) {
      var fecha = li.getAttribute("data-fecha") || "";
      var t = fecha.split("-");
      if (t.length !== 3) return;
      var hora = texto(li, ".actividad__hora");
      actos.push({
        nodo: li,
        dia: parseInt(t[2], 10),
        anio: parseInt(t[0], 10),
        mes: parseInt(t[1], 10) - 1,
        /* La marca de tiempo, no el número de día: con el calendario a
           caballo entre dos meses, ordenar por el día suelto manda el 29 de
           noviembre detrás del 28 de diciembre. */
        sello: new Date(parseInt(t[0], 10), parseInt(t[1], 10) - 1, parseInt(t[2], 10)).getTime(),
        hora: hora,
        orden: (hora.match(/\d{1,2}:\d{2}/) || ["99:99"])[0],
        titulo: texto(li, ".actividad__titulo"),
        lugar: texto(li, ".actividad__lugar"),
        detalle: texto(li, ".actividad__texto"),
        /* Los nodos, además del texto: desde diciembre de 2026 el lugar y el
           detalle pueden traer enlaces —el nombre de cada templo lleva a su
           dirección—, y la ventana los copia tal cual en vez de aplanarlos a
           texto. El texto suelto se conserva porque lo usan el orden, la
           cuadrícula y la portada. */
        nodoLugar: li.querySelector(".actividad__lugar"),
        nodoTexto: li.querySelector(".actividad__texto"),
        nodoNota: li.querySelector(".actividad__nota"),
        nodoTemplos: li.querySelector(".actividad__templos"),
        destacada: li.classList.contains("actividad--destacada"),
        indice: i
      });
    });
    actos.sort(function (a, b) {
      if (a.sello !== b.sello) return a.sello - b.sello;
      if (a.orden !== b.orden) return a.orden < b.orden ? -1 : 1;
      return a.indice - b.indice;
    });

    /* --- Poner cada actividad en su sitio dentro de la lista -------------- */
    actos.forEach(function (acto) {
      agenda.appendChild(acto.nodo);
      if (!acto.nodo.querySelector(".actividad__dia")) {
        var rotulo = document.createElement("p");
        rotulo.className = "actividad__dia";
        var d = new Date(acto.anio, acto.mes, acto.dia);
        rotulo.textContent = DIAS_LARGOS[(d.getDay() + 6) % 7].replace(/^./, function (c) {
          return c.toUpperCase();
        }) + " " + acto.dia +
          /* Si la actividad no es del mes del título hay que decir de cuál
             es: «Domingo 29» a secas, bajo un <h1> que dice diciembre, se
             lee como el 29 de diciembre. */
          (acto.mes !== numMes ? " de " + MESES[acto.mes] : "");
        acto.nodo.insertBefore(rotulo, acto.nodo.firstChild);
      }
    });

    var ventana = crearVentana();

    /* --- Dibujar la cuadrícula ------------------------------------------- */
    if (rejilla) {
      // getDay() da 0 para domingo; la semana aquí empieza en lunes.
      var huecoInicial = (inicio.getDay() + 6) % 7;
      var hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      var selloHoy = hoy.getTime();

      var html = "";
      DIAS_CORTOS.forEach(function (d) {
        html += '<div class="calendario__rotulo">' + d + "</div>";
      });
      for (var h = 0; h < huecoInicial; h++) {
        html += '<div class="calendario__dia calendario__dia--fuera"></div>';
      }
      var celdas = 0;
      var cursor = new Date(inicio.getTime());
      while (cursor <= fin) {
        var sello = cursor.getTime();
        var clase = "calendario__dia";
        if (sello === selloHoy) clase += " calendario__dia--hoy";
        if (cursor.getMonth() !== numMes) clase += " calendario__dia--previo";
        html += '<div class="' + clase + '"><span class="calendario__numero">' +
          cursor.getDate() + "</span>";
        actos.forEach(function (acto) {
          if (acto.sello !== sello) return;
          html += '<button type="button" class="calendario__acto' +
            (acto.destacada ? " calendario__acto--destacada" : "") +
            '" data-acto="' + acto.indice + '">' +
            (acto.hora ? "<strong>" + escapar(acto.hora) + "</strong>" : "") +
            escapar(acto.titulo) + "</button>";
        });
        html += "</div>";
        celdas++;
        cursor.setDate(cursor.getDate() + 1);
      }
      // Completar la última semana para que la caja no quede dentada.
      var ocupadas = huecoInicial + celdas;
      var sobran = (7 - (ocupadas % 7)) % 7;
      for (var f = 0; f < sobran; f++) {
        html += '<div class="calendario__dia calendario__dia--fuera"></div>';
      }
      rejilla.innerHTML = html;
      rejilla.removeAttribute("aria-hidden");
      // La sección solo se marca cuando la cuadrícula existe de verdad.
      var seccion = rejilla.closest("section") || rejilla.parentNode;
      seccion.classList.add("con-calendario");

      rejilla.addEventListener("click", function (e) {
        var boton = e.target.closest(".calendario__acto");
        if (!boton) return;
        var acto = actos[parseInt(boton.getAttribute("data-acto"), 10)];
        if (acto) ventana.abrir(acto, boton);
      });
    }

    /* --- La agenda también abre la ventana -------------------------------- */
    actos.forEach(function (acto) {
      if (!acto.detalle) return;
      /* Salvo que la fila lleve enlaces dentro. Un role="button" vuelve
         decorativos a sus hijos para un lector de pantalla, así que el
         nombre del templo dejaría de ser alcanzable justo donde se puso
         para que se pinche. Y no se pierde nada: la fila de la agenda ya
         enseña entero lo que la ventana repetiría —hora, lugar y texto—,
         de modo que aquí la ventana sobraba. En la cuadrícula la casilla
         sigue abriéndola, que ahí sí hay algo que no se ve. */
      if (acto.nodo.querySelector("a")) return;
      acto.nodo.setAttribute("tabindex", "0");
      acto.nodo.setAttribute("role", "button");
      acto.nodo.style.cursor = "pointer";
      acto.nodo.addEventListener("click", function () { ventana.abrir(acto, acto.nodo); });
      acto.nodo.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ventana.abrir(acto, acto.nodo); }
      });
    });

    function texto(li, sel) {
      var el = li.querySelector(sel);
      return el ? el.textContent.trim() : "";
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
     Sacramentos: la rejilla que se despliega
     Siete tarjetas con su acuarela, y el detalle a todo el ancho debajo de la
     fila de la que salió.

     **Colocar el panel es lo que no puede hacer el CSS solo.** El panel es
     hermano de las tarjetas y ocupa la fila entera, pero el colocador
     automático de la rejilla lo pone justo detrás de SU tarjeta, y entonces
     las que iban a su lado se van a la fila siguiente y la rejilla se
     reordena sola. Aquí se mide a qué fila pertenece la tarjeta —por su
     offsetTop, con el panel fuera— y el panel se mueve detrás de la última
     de esa fila. Hay que repetirlo al cambiar el ancho, porque la rejilla
     pasa de tres columnas a dos y a una.

     El botón lo monta este código: en el HTML no hay ninguno y todo está a la
     vista, así que sin JavaScript la página se lee entera.

     Y los enlaces del menú de las trece páginas apuntan a cada sacramento por
     ancla, así que al llegar con #sac-bautismo se abre ese y no otro.
     ------------------------------------------------------------------------ */
  function iniciarSacramentos() {
    var rejilla = document.querySelector(".rejilla-sacramentos");
    if (!rejilla) return;
    var tarjetas = rejilla.querySelectorAll(".sacramento");
    if (!tarjetas.length) return;

    var abierta = null;

    function panelDe(t) { return document.getElementById("det-" + t.id); }

    function colocar(t, panel) {
      // Se mide con el panel fuera: dentro, él mismo mueve las filas.
      if (panel.parentNode) panel.parentNode.removeChild(panel);
      var fila = t.offsetTop, ultima = t;
      Array.prototype.forEach.call(tarjetas, function (o) {
        if (o.offsetTop === fila) ultima = o;
      });
      rejilla.insertBefore(panel, ultima.nextSibling);
    }

    function cerrar(t) {
      var panel = panelDe(t);
      t.classList.remove("sacramento--abierto");
      t.querySelector(".sacramento__boton").setAttribute("aria-expanded", "false");
      panel.hidden = true;
      // Vuelve detrás de su propia tarjeta, que es donde lo escribe el HTML.
      // Escondido no se ve, pero dejarlo donde cayó deja el documento con los
      // paneles barajados y eso se paga al depurar.
      rejilla.insertBefore(panel, t.nextSibling);
      abierta = null;
    }

    function abrir(t, desplazar) {
      if (abierta && abierta !== t) cerrar(abierta);
      if (abierta === t) { cerrar(t); return; }
      var panel = panelDe(t);
      panel.hidden = false;
      colocar(t, panel);
      t.classList.add("sacramento--abierto");
      t.querySelector(".sacramento__boton").setAttribute("aria-expanded", "true");
      abierta = t;
      if (desplazar) t.scrollIntoView({ block: "start" });
    }

    Array.prototype.forEach.call(tarjetas, function (t) {
      var panel = panelDe(t);
      var nombre = t.querySelector(".sacramento__nombre");
      if (!panel || !nombre) return;

      var boton = document.createElement("button");
      boton.className = "sacramento__boton";
      boton.type = "button";
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-controls", panel.id);
      while (nombre.firstChild) boton.appendChild(nombre.firstChild);
      nombre.appendChild(boton);

      /* La línea que dice que la tarjeta se abre. Es decorativa para el
         lector de pantalla —el botón es el nombre y ya lleva aria-expanded—,
         pero para quien mira es la única señal de que hay algo detrás: un
         galón suelto en la esquina no se entendía. */
      var accion = document.createElement("span");
      accion.className = "sacramento__accion";
      accion.setAttribute("aria-hidden", "true");
      accion.innerHTML = "Más información" +
        '<i class="ico" aria-hidden="true"><svg><use href="#i-caret-down"></use></svg></i>';
      t.appendChild(accion);

      panel.hidden = true;
      boton.addEventListener("click", function () { abrir(t, false); });

      var cruz = document.createElement("button");
      cruz.className = "sacramento__cerrar";
      cruz.type = "button";
      cruz.setAttribute("aria-label", "Cerrar " + boton.textContent.trim());
      cruz.innerHTML = '<i class="ico" aria-hidden="true"><svg><use href="#i-x"></use></svg></i>';
      cruz.addEventListener("click", function () {
        cerrar(t);
        boton.focus();
      });
      panel.insertBefore(cruz, panel.firstChild);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && abierta) {
        var t = abierta;
        cerrar(t);
        t.querySelector(".sacramento__boton").focus();
      }
    });

    // La rejilla cambia de columnas con el ancho: la fila del panel también.
    var espera;
    window.addEventListener("resize", function () {
      if (!abierta) return;
      clearTimeout(espera);
      espera = setTimeout(function () {
        if (abierta) colocar(abierta, panelDe(abierta));
      }, 150);
    });

    function porAncla() {
      var id = location.hash.slice(1);
      if (!id) return;
      var t = document.getElementById(id);
      if (t && t.classList.contains("sacramento")) abrir(t, true);
    }
    window.addEventListener("hashchange", porAncla);
    porAncla();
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
       id, data-fecha, data-tipo, data-estado, data-validado  · atributos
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
        var h = negrita ? (negrita.textContent.match(/\d{1,2}:\d{2}/) || [""])[0] : "";
        templos.push({
          hora: h ? normalHora(h) : "",
          lugar: t.textContent.replace(negrita ? negrita.textContent : "", "").trim()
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
        titulo: dato(li, ".actividad__titulo"),
        lugar: dato(li, ".actividad__lugar"),
        nota: dato(li, ".actividad__nota"),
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
    hueco.innerHTML =
      '<i class="ico" aria-hidden="true"><svg><use href="#i-calendar-dots"></use></svg></i>' +
      '<a class="franja" href="calendario.html' + (e.id ? "#" + escapar(e.id) : "") + '">' +
        '<span class="franja__linea">' +
          (rotulo ? '<span class="estado estado--' + e.estado + '">' + rotulo + "</span> " : "") +
          "<strong>" + cuando + ":</strong> " + escapar(partes.join(" · ")) +
        "</span>" +
        '<span class="franja__ver">Ver detalle <span aria-hidden="true">→</span></span>' +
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
      /* La misma regla de «ya pasó» que la barra, a la hora y no al día: si
         no, a las 09:30 la barra ya anunciaba la Inmaculada mientras este
         bloque, en la misma pantalla, seguía con el Aguinaldo de las 07:00. */
      var ahora = ahoraChile();
      var actos = lista
        .filter(function (e) { return sigueEnPie(e, ahora); })
        .map(function (e) {
          var t = e.fecha.split("-");
          return { fecha: new Date(+t[0], +t[1] - 1, +t[2]), hora: e.horaTexto,
                   titulo: e.titulo, lugar: e.lugar };
        });
      if (!actos.length) return;
      if (caja) pintarTarjetas(caja, actos);
      if (pastilla) encenderPastilla(pastilla, actos[0]);
    }, function () { /* se queda el título y el botón */ });
  }

  function pintarTarjetas(caja, actos) {
    var html = "";
    actos.slice(0, 3).forEach(function (a) {
      var dia = DIAS_LARGOS[(a.fecha.getDay() + 6) % 7];
      // La fecha va en bloque vertical, como la hoja de un calendario: ocupa
      // mucho menos que escrita «Domingo 6 de diciembre» y se lee de un golpe.
      html += '<article class="proxima">' +
        '<p class="proxima__fecha"><span class="proxima__dia-semana">' +
          escapar(dia.slice(0, 3)) + '</span>' +
          '<span class="proxima__numero">' + a.fecha.getDate() + '</span>' +
          '<span class="proxima__mes">' + MESES_BREVES[a.fecha.getMonth()] + '</span></p>' +
        '<div class="proxima__cuerpo">' +
          '<h3 class="proxima__titulo">' + escapar(a.titulo) + "</h3>" +
          (a.hora || a.lugar
            ? '<p class="proxima__dato">' +
              (a.hora ? escapar(a.hora) : "") +
              (a.hora && a.lugar ? " · " : "") +
              (a.lugar ? escapar(a.lugar) : "") + "</p>"
            : "") +
        "</div></article>";
    });
    caja.innerHTML = html;
    caja.classList.add("proximas--con-datos");
  }

  /* Escribe en la píldora la actividad más próxima y la enciende. */
  function encenderPastilla(pastilla, acto) {
    var DIAS_BREVES = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"];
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
     9. La fecha de hoy en la franja del Evangelio
     Un solo dato, del reloj del visitante: así la franja dice «hoy» de
     verdad sin que nadie tenga que mantenerla. Si el JavaScript no corre, el
     elemento se queda vacío y la franja sigue teniendo su título y su
     botón, que es lo que de verdad hace falta.
     ------------------------------------------------------------------------ */
  function iniciarFechaHoy() {
    var caja = document.querySelector("[data-fecha-hoy]");
    if (!caja) return;
    var d = new Date();
    var dia = DIAS_LARGOS[(d.getDay() + 6) % 7];
    caja.textContent = dia.charAt(0).toUpperCase() + dia.slice(1) + " " +
      d.getDate() + " de " + MESES[d.getMonth()] + " de " + d.getFullYear();
  }

  function iniciar() {
    iniciarMenu();
    iniciarPastorales();
    iniciarCertificados();
    iniciarMenuFijo();
    iniciarMenuAlto();
    iniciarRevelado();
    iniciarVisor();
    iniciarVentanas();
    iniciarSacramentos();
    iniciarCalendario();
    iniciarFranja();
    iniciarProximas();
    iniciarFechaHoy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
