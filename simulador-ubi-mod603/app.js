/* ==========================================================================
   Controlador principal: Simulación de Armado 4D y Generador de Informe
   ========================================================================== */

(function () {
  const CATALOGO = window.UBI_CATALOG;

  const estado = {
    seleccion: {
      motherboard: CATALOGO.motherboards[0],
      cpu: CATALOGO.cpus[2],
      ram: CATALOGO.rams[2],
      storage: CATALOGO.storages[1],
      gpu: CATALOGO.gpus[0],
      psu: CATALOGO.psus[2],
      caseItem: CATALOGO.cases[1],
      monitor: CATALOGO.monitors[2],
      stabilizer: CATALOGO.stabilizers[2],
      surge: CATALOGO.surgeProtectors[0]
    },
    ramCantidad: 1,
    softwareCostBs: 0,
    serviceCostBs: 0,
    otherCostBs: 0,
    discountBs: 0,
    pasosArmados: new Set(),
    osInstalado: false,
    appsInstaladas: {
      chipsetGpu: false,
      netAudio: false,
      officeChrome: false,
      securityDev: false
    },
    cmdEjecutados: new Set(),
    historialCmd: [],
    indiceHistorial: -1
  };

  let ultimoHudTs = 0;
  function actualizarHudTelemetria(tiempo) {
    if (tiempo - ultimoHudTs < 0.35) return;
    ultimoHudTs = tiempo;

    const compat = window.validateBuild(estado.seleccion);
    const encendido = estado.pasosArmados.size === 8 && compat.compatible;
    const hudIzq = document.getElementById("hudTelemetryLeft");
    const hudDer = document.getElementById("hudTelemetryRight");
    if (!hudIzq || !hudDer) return;

    if (encendido) {
      const tempC = (37.5 + Math.sin(tiempo * 0.9) * 1.4).toFixed(1);
      const rpm = Math.round(1180 + Math.sin(tiempo * 1.4) * 35);
      hudIzq.innerHTML = `<strong>TELEMETRÍA 4D</strong><br>Estado: Operativo (POST OK)<br>Consumo: ~${compat.estimatedWatts} W / ${estado.seleccion.psu.watts} W`;
      hudDer.innerHTML = `<strong>TÉRMICA &amp; ENERGÍA</strong><br>Temp CPU: ${tempC} °C | ${rpm} RPM<br>Rieles: 12.0V · 5.0V · 3.3V`;
    } else {
      hudIzq.innerHTML = `<strong>TELEMETRÍA 4D</strong><br>Estado: Montaje (${estado.pasosArmados.size}/8)<br>Consumo: 0 W`;
      hudDer.innerHTML = `<strong>TÉRMICA &amp; ENERGÍA</strong><br>Temp CPU: Ambiente (18 °C)<br>Rieles: Desenergizado`;
    }
  }

  const canvas4D = document.getElementById("canvas4D");
  const visor4D = new window.SimuladorPC4D(canvas4D, actualizarHudTelemetria);

  function mostrarAviso(mensaje) {
    const toast = document.getElementById("toast");
    toast.textContent = mensaje;
    toast.classList.add("show");
    clearTimeout(mostrarAviso._t);
    mostrarAviso._t = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  // Navegación por pestañas
  function iniciarTabs() {
    const botones = document.querySelectorAll(".tab-btn");
    const paneles = document.querySelectorAll(".panel");

    botones.forEach((btn) => {
      btn.addEventListener("click", () => {
        botones.forEach((b) => b.classList.remove("active"));
        paneles.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");

        if (btn.dataset.tab === "tab-informe") {
          renderVistaPreviaInforme();
        }
      });
    });

    document.getElementById("btnGoArmado").addEventListener("click", () => {
      document.querySelector('[data-tab="tab-armado"]').click();
    });
  }

  // Selector de los 10 componentes de hardware
  const definicionCampos = [
    { key: "motherboard", label: "1. Placa madre", desc: "Socket, chipset y DDR", lista: CATALOGO.motherboards },
    { key: "cpu", label: "2. Procesador", desc: "CPU / APU", lista: CATALOGO.cpus },
    { key: "ram", label: "3. Memoria RAM", desc: "Módulos DDR4 / DDR5", lista: CATALOGO.rams, tieneCant: true },
    { key: "storage", label: "4. Almacenamiento", desc: "SSD M.2 / SATA", lista: CATALOGO.storages },
    { key: "gpu", label: "5. Tarjeta gráfica", desc: "Integrada o dedicada", lista: CATALOGO.gpus },
    { key: "psu", label: "6. Fuente de poder", desc: "Watts reales ATX", lista: CATALOGO.psus },
    { key: "caseItem", label: "7. Gabinete y refrigeración", desc: "Case + ventilación", lista: CATALOGO.cases },
    { key: "monitor", label: "8. Monitor y periféricos", desc: "Pantalla + teclado/mouse", lista: CATALOGO.monitors },
    { key: "stabilizer", label: "9. Estabilizador", desc: "Regulador AVR", lista: CATALOGO.stabilizers },
    { key: "surge", label: "10. Cortapicos", desc: "Supresor de picos (Est.)", lista: CATALOGO.surgeProtectors }
  ];

  function renderFormularioComponentes() {
    const contenedor = document.getElementById("componentsForm");
    contenedor.innerHTML = "";

    definicionCampos.forEach((campo) => {
      const fila = document.createElement("div");
      fila.className = "comp-row";

      const info = document.createElement("div");
      info.innerHTML = `<span class="comp-title">${campo.label}</span><span class="comp-desc">${campo.desc}</span>`;

      const controles = document.createElement("div");
      controles.style.display = "flex";
      controles.style.gap = "8px";

      const select = document.createElement("select");
      campo.lista.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.id;
        const pOrig = window.formatMoneyOrig(item.price, item.currency);
        const pBs = window.toBs(item.price, item.currency).toFixed(2);
        opt.textContent = `${item.model} (${pOrig} ≈ ${pBs} Bs)`;
        if (estado.seleccion[campo.key].id === item.id) opt.selected = true;
        select.appendChild(opt);
      });

      select.addEventListener("change", () => {
        estado.seleccion[campo.key] = campo.lista.find((x) => x.id === select.value);
        actualizarTodo();
      });

      controles.appendChild(select);

      if (campo.tieneCant) {
        const cantSel = document.createElement("select");
        cantSel.style.width = "82px";
        [1, 2].forEach((n) => {
          const o = document.createElement("option");
          o.value = String(n);
          o.textContent = `${n}x`;
          if (estado.ramCantidad === n) o.selected = true;
          cantSel.appendChild(o);
        });
        cantSel.addEventListener("change", () => {
          estado.ramCantidad = Number(cantSel.value);
          actualizarTodo();
        });
        controles.appendChild(cantSel);
      }

      const itemActual = estado.seleccion[campo.key];
      let subBs = window.toBs(itemActual.price, itemActual.currency);
      if (campo.key === "ram") subBs *= estado.ramCantidad;
      if (campo.key === "monitor") {
        subBs = window.toBs(itemActual.monitorPrice, itemActual.monitorCurrency) + (itemActual.peripheralsBs || 120);
      }

      const precioTag = document.createElement("div");
      precioTag.className = "price-tag";
      precioTag.textContent = `${subBs.toFixed(2)} Bs`;

      fila.appendChild(info);
      fila.appendChild(controles);
      fila.appendChild(precioTag);
      contenedor.appendChild(fila);
    });
  }

  function renderCompatibilidadYPresupuesto() {
    const compat = window.validateBuild(estado.seleccion);
    const box = document.getElementById("compatBox");
    let html = "";

    if (compat.compatible) {
      html += `<div class="alert alert-ok"><strong>✔ Compatibilidad verificada</strong><br>Socket ${estado.seleccion.motherboard.socket}, memoria ${estado.seleccion.motherboard.ramType}, almacenamiento ${estado.seleccion.storage.iface} y UEFI/TPM 2.0 listos. Consumo estimado: <strong>~${compat.estimatedWatts}W</strong> (Fuente: ${estado.seleccion.psu.watts}W).</div>`;
    } else {
      compat.issues.forEach((err) => {
        html += `<div class="alert alert-err"><strong>✖ Incompatibilidad:</strong> ${window.escapeHtml(err)}</div>`;
      });
    }

    compat.warnings.forEach((adv) => {
      html += `<div class="alert alert-warn"><strong>⚠ Advertencia:</strong> ${window.escapeHtml(adv)}</div>`;
    });

    box.innerHTML = html;

    const b = window.calcularPresupuesto(estado);
    document.getElementById("budgetSummaryTable").innerHTML = `
      <tr><td>Total hardware (10 ítems + periféricos)</td><td style="text-align:right;"><strong>${b.totalHardware.toFixed(2)} Bs</strong></td></tr>
      <tr><td>Total software y licencias</td><td style="text-align:right;">${b.totalSoftware.toFixed(2)} Bs</td></tr>
      <tr><td>Total servicios técnicos</td><td style="text-align:right;">${b.totalServicios.toFixed(2)} Bs</td></tr>
      <tr><td>Otros costos menos descuentos</td><td style="text-align:right;">${b.otrosCostosNeto.toFixed(2)} Bs</td></tr>
      <tr class="total"><td>COSTO TOTAL DEL EQUIPO</td><td style="text-align:right;">${b.costoTotal.toFixed(2)} Bs</td></tr>
      <tr><td colspan="2" style="font-size:0.78rem; color:#4b5a70; border:none;">Equivalente aprox.: $ ${(b.costoTotal / b.tc).toFixed(2)} USD (T/C: ${b.tc.toFixed(2)} Bs/USD)</td></tr>
    `;
  }

  function iniciarControlesCostos() {
    const mapCostos = {
      inputSoftwareCost: "softwareCostBs",
      inputServiceCost: "serviceCostBs",
      inputOtherCost: "otherCostBs",
      inputDiscount: "discountBs"
    };

    Object.keys(mapCostos).forEach((id) => {
      document.getElementById(id).addEventListener("input", (e) => {
        estado[mapCostos[id]] = Number(e.target.value) || 0;
        renderCompatibilidadYPresupuesto();
      });
    });
  }

  // Simulador 4D de armado
  function obtenerPasosArmado() {
    const s = estado.seleccion;
    const totalRam = s.ram.capacityGB * estado.ramCantidad;
    return [
      { id: 1, title: "1. Montar Fuente de Poder ATX", desc: `Fijar ${s.psu.model} (${s.psu.watts}W) en la bahía inferior.` },
      { id: 2, title: "2. Instalar Procesador en Socket", desc: `Insertar ${s.cpu.model} alineando la muesca en socket ${s.motherboard.socket}.` },
      { id: 3, title: "3. Aplicar Pasta Térmica y Cooler", desc: "Colocar disipador sobre el CPU y conectar ventilador PWM." },
      { id: 4, title: "4. Insertar Memoria RAM", desc: `Instalar ${estado.ramCantidad}x ${s.ram.model} (${totalRam} GB ${s.ram.ramType}).` },
      { id: 5, title: "5. Montar Almacenamiento Sólido", desc: `Fijar ${s.storage.model} (${s.storage.iface}) en su puerto.` },
      { id: 6, title: "6. Fijar Placa Madre y Cableado", desc: `Atornillar ${s.motherboard.model} en gabinete y conectar ATX 24-pin / EPS 8-pin.` },
      { id: 7, title: "7. Tarjeta Gráfica y Ventilación", desc: s.gpu.isIntegrated ? `Activar salidas de placa para ${s.cpu.igpuName} y fans del chasis.` : `Montar ${s.gpu.model} en ranura PCIe x16 y ventiladores.` },
      { id: 8, title: "8. Monitor, Estabilizador y POST", desc: `Conectar ${s.monitor.monitorOnlyName}, ${s.stabilizer.model}, cortapicos y encender.` }
    ];
  }

  function renderSimuladorArmado() {
    const s = estado.seleccion;
    const compat = window.validateBuild(s);
    const lista = document.getElementById("assemblyStepsList");
    lista.innerHTML = "";

    obtenerPasosArmado().forEach((paso) => {
      const listo = estado.pasosArmados.has(paso.id);
      const card = document.createElement("div");
      card.className = `step-card ${listo ? "done" : ""}`;
      card.innerHTML = `
        <div>
          <strong style="font-size:0.86rem;">${window.escapeHtml(paso.title)}</strong>
          <div style="font-size:0.78rem; color:#4b5a70;">${window.escapeHtml(paso.desc)}</div>
        </div>
        <button class="btn btn-sm ${listo ? "btn-emerald" : "btn-primary"}" type="button">${listo ? "Listo ✔" : "Montar"}</button>
      `;
      card.addEventListener("mouseenter", () => {
        visor4D.pasoDestacado = paso.id;
      });
      card.addEventListener("mouseleave", () => {
        visor4D.pasoDestacado = null;
      });
      card.querySelector("button").addEventListener("click", () => {
        estado.pasosArmados.add(paso.id);
        renderSimuladorArmado();
      });
      lista.appendChild(card);
    });

    document.getElementById("chassisTitle").textContent = `${s.caseItem.model} · ${s.motherboard.model}`;

    visor4D.actualizarEstado({
      pasos: estado.pasosArmados,
      seleccion: s,
      ramCantidad: estado.ramCantidad,
      esCompatible: compat.compatible
    });

    const badge = document.getElementById("postBadge");
    const bios = document.getElementById("biosScreen");

    if (estado.pasosArmados.size === 8 && compat.compatible) {
      badge.className = "pill pill-ok";
      badge.textContent = "POST: OK · Sistema Energizado";
      bios.textContent = `UEFI BIOS Utility (Estación 4D · 4K UHD)
Board   : ${s.motherboard.model} (${s.motherboard.chipset})
CPU     : ${s.cpu.model} [${s.cpu.socket}]
RAM     : ${s.ram.capacityGB * estado.ramCantidad} GB ${s.ram.ramType}-${s.ram.speedMHz} MT/s
Disk    : ${s.storage.model} [GPT / UEFI Ready]
Video   : ${s.gpu.isIntegrated ? s.cpu.igpuName : s.gpu.model}
Estado  : TPM 2.0 y Secure Boot activos. Flujo térmico y energía estables.`;
    } else if (estado.pasosArmados.size === 8 && !compat.compatible) {
      badge.className = "pill";
      badge.style.background = "#fae1e4";
      badge.style.color = "#8f1d2c";
      badge.textContent = "POST: Error de Hardware";
      bios.textContent = `ALERTA EN POST:\n${compat.issues.join("\n")}`;
    } else {
      badge.className = "pill pill-wait";
      badge.textContent = `Ensamblaje: ${estado.pasosArmados.size} / 8`;
      bios.textContent = "UEFI BIOS / POST en espera... Completa las 8 fases de montaje para energizar el sistema en 4D.";
    }
  }

  function iniciarControles4D() {
    document.getElementById("btnAutoAssemble").addEventListener("click", () => {
      for (let i = 1; i <= 8; i++) estado.pasosArmados.add(i);
      renderSimuladorArmado();
      mostrarAviso("Ensamblaje completo en 4D ejecutado y POST verificado.");
    });

    document.getElementById("btnResetAssemble").addEventListener("click", () => {
      estado.pasosArmados.clear();
      renderSimuladorArmado();
    });

    const sliderExp = document.getElementById("rangeExplode4D");
    const pctExp = document.getElementById("explodePct");
    sliderExp.addEventListener("input", () => {
      const val = Number(sliderExp.value) || 0;
      visor4D.explosion = val / 100;
      pctExp.textContent = `${val}%`;
    });

    const btnOrb = document.getElementById("btnToggleOrbit");
    btnOrb.addEventListener("click", () => {
      visor4D.autoRotar = !visor4D.autoRotar;
      btnOrb.textContent = visor4D.autoRotar ? "⏸ Pausar Órbita" : "⟳ Auto-Órbita";
    });

    const btnFlow = document.getElementById("btnToggleFlow");
    btnFlow.addEventListener("click", () => {
      visor4D.mostrarFlujo = !visor4D.mostrarFlujo;
      btnFlow.textContent = visor4D.mostrarFlujo ? "💨 Flujo Térmico: ON" : "💨 Flujo Térmico: OFF";
    });

    document.querySelectorAll(".cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => visor4D.definirVista(btn.dataset.cam));
    });
  }

  // Fase 2: Windows 11 Pro, Drivers y Consola CMD Manual
  function renderSoftware() {
    const s = estado.seleccion;
    document.getElementById("osDiskName").textContent = s.storage.model;
    const capPrincipal = Math.max(s.storage.capacityGB - 2, 200);

    document.getElementById("gptTableBody").innerHTML = `
      <tr><td>Partición 1 (EFI)</td><td>100 MB</td><td>FAT32</td><td>Sistema EFI</td></tr>
      <tr><td>Partición 2 (MSR)</td><td>16 MB</td><td>RAW</td><td>Reservada MSR</td></tr>
      <tr><td>Partición 3 (Principal)</td><td>~${capPrincipal} GB</td><td>NTFS</td><td>Datos / SO (C:)</td></tr>
      <tr><td>Partición 4 (Recuperación)</td><td>650 MB</td><td>NTFS</td><td>Windows Recovery</td></tr>
    `;

    const badgeOs = document.getElementById("osInstallStatus");
    const logOs = document.getElementById("osProgressLog");
    if (estado.osInstalado) {
      badgeOs.className = "pill pill-ok";
      badgeOs.textContent = "✔ Windows 11 Pro (24H2) Activo";
      logOs.textContent = "Instalación limpia completada en tabla GPT/UEFI · Licencia digital activa · Windows Defender activo.";
    } else {
      badgeOs.className = "pill pill-wait";
      badgeOs.textContent = "Pendiente";
      logOs.textContent = "Pulsa el botón para simular la instalación limpia desde USB UEFI.";
    }

    const apps = [
      { key: "chipsetGpu", nombre: `Drivers Chipset (${s.motherboard.chipset}) y Video (${s.gpu.isIntegrated ? s.cpu.igpuName : s.gpu.brand})`, detalle: `Fuente oficial ${s.motherboard.brand} / ${s.gpu.brand}` },
      { key: "netAudio", nombre: "Drivers Red Ethernet/Wi-Fi y Audio HD Realtek", detalle: `Sitio oficial ${s.motherboard.brand} / Windows Update` },
      { key: "officeChrome", nombre: "Office LTSC, Google Chrome, 7-Zip y Adobe Reader", detalle: "Licencia académica / Freeware / LGPL" },
      { key: "securityDev", nombre: "Windows Defender y utilitarios (VS Code / Git)", detalle: "Integrado Windows 11 Pro / MIT" }
    ];

    const contApps = document.getElementById("driversAppsList");
    contApps.innerHTML = "";
    apps.forEach((app) => {
      const ok = estado.appsInstaladas[app.key];
      const fila = document.createElement("div");
      fila.style.cssText = "display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 0; border-bottom:1px solid #e2e8f0;";
      fila.innerHTML = `
        <div>
          <strong>${window.escapeHtml(app.nombre)}</strong>
          <div style="font-size:0.75rem; color:#4b5a70;">${window.escapeHtml(app.detalle)}</div>
        </div>
        <button class="btn btn-sm ${ok ? "btn-emerald" : "btn-outline"}" type="button">${ok ? "Instalado ✔" : "Instalar"}</button>
      `;
      fila.querySelector("button").addEventListener("click", () => {
        estado.appsInstaladas[app.key] = true;
        renderSoftware();
      });
      contApps.appendChild(fila);
    });
  }

  function procesarComandoManual(textoOriginal) {
    const s = estado.seleccion;
    const totalRam = s.ram.capacityGB * estado.ramCantidad;
    const limpio = textoOriginal.trim();
    if (!limpio) return;

    const norm = limpio.toLowerCase().replace(/\s+/g, " ");
    const consola = document.getElementById("cmdTerminal");

    if (norm === "cls" || norm === "clear") {
      consola.textContent = "Microsoft Windows [Versión 10.0.26100.2454 - Entorno Simulado]";
      return;
    }

    let salida = "";
    let pruebaId = null;

    if (norm === "help") {
      salida = `Comandos de diagnóstico soportados:
  systeminfo                              - Información general de SO, CPU y RAM
  sfc /scannow                            - Integridad de archivos del sistema
  DISM /Online /Cleanup-Image /CheckHealth- Estado del almacén de componentes
  chkdsk C:                               - Integridad del sistema de archivos del disco
  mdsched                                 - Diagnóstico de memoria RAM
  pnputil /enum-devices /problem          - Verificación de drivers y dispositivos
  wmic cpu get loadpercentage             - Carga actual del procesador
  ipconfig /all                           - Configuración de red IP/DHCP/DNS
  ping 8.8.8.8                            - Prueba de conectividad hacia Internet
  ver | cls | help                        - Versión, limpiar consola o ayuda`;
    } else if (norm === "ver") {
      salida = "Microsoft Windows [Versión 10.0.26100.2454] – Windows 11 Pro 24H2 (Simulado)";
    } else if (norm === "systeminfo") {
      pruebaId = 1;
      salida = `Nombre de host:              ESTACION-MOD603
Nombre del sistema operativo: Microsoft Windows 11 Pro
Versión del sistema operativo:10.0.26100 N/D Compilación 26100 (24H2)
Tipo de sistema:              x64-based PC
Procesador(es):               1 Procesadores instalados: ${s.cpu.model}
Memoria física total:         ${(totalRam * 1024).toLocaleString("es-BO")} MB (${totalRam} GB ${s.ram.ramType})
Estado (Entorno Simulado):    [X] Normal`;
    } else if (norm === "sfc /scannow") {
      pruebaId = 2;
      salida = `Iniciando examen en el sistema. Comprobación 100% completada.
Protección de recursos de Windows no encontró ninguna infracción de integridad.
Estado (Entorno Simulado): [X] Sin errores`;
    } else if (norm === "dism /online /cleanup-image /checkhealth") {
      pruebaId = 3;
      salida = `Herramienta Administración y mantenimiento de imágenes de implementación
Versión: 10.0.26100.1150
No se detectaron daños en el almacén de componentes. La operación se completó correctamente.
Estado (Entorno Simulado): [X] Saludable`;
    } else if (norm === "chkdsk c:" || norm === "chkdsk") {
      pruebaId = 4;
      salida = `El tipo del sistema de archivos es NTFS.
Unidad examinada: ${s.storage.model}
Windows examinó el sistema de archivos y no encontró problemas. 0 KB en sectores defectuosos.
Estado (Entorno Simulado): [X] Sin errores`;
    } else if (norm === "mdsched" || norm === "mdsched.exe") {
      pruebaId = 5;
      salida = `Diagnóstico de memoria de Windows (Entorno Simulado)
Módulos analizados: ${estado.ramCantidad}x ${s.ram.model} (${totalRam} GB ${s.ram.ramType})
Pasada estándar completada: No se detectaron errores de memoria.
Estado (Entorno Simulado): [X] Sin errores`;
    } else if (norm === "pnputil /enum-devices /problem") {
      pruebaId = 6;
      salida = `Utilidad de Plug and Play de Microsoft
Buscando dispositivos con errores o controladores faltantes...
0 dispositivos con problemas encontrados (Chipset, Video, Red y Audio OK).
Estado (Entorno Simulado): [X] Sin problemas`;
    } else if (norm === "wmic cpu get loadpercentage") {
      pruebaId = 7;
      salida = `LoadPercentage
4
Carga estable para ${s.cpu.model} sin saturación de recursos.
Estado (Entorno Simulado): [X] Rendimiento normal`;
    } else if (norm === "ipconfig /all") {
      pruebaId = 8;
      salida = `Configuración IP de Windows (Simulado)
Adaptador de Ethernet / Wi-Fi:
   DHCP habilitado . . . . . . . . . : Sí
   Dirección IPv4. . . . . . . . . . : 192.168.1.45
   Puerta de enlace predeterminada . : 192.168.1.1
   Servidores DNS. . . . . . . . . . : 8.8.8.8
Estado (Entorno Simulado): [X] Configuración IP correcta`;
    } else if (norm === "ping 8.8.8.8") {
      pruebaId = 8;
      salida = `Haciendo ping a 8.8.8.8 con 32 bytes de datos:
Respuesta desde 8.8.8.8: bytes=32 tiempo=18ms TTL=117
Respuesta desde 8.8.8.8: bytes=32 tiempo=17ms TTL=117
Respuesta desde 8.8.8.8: bytes=32 tiempo=19ms TTL=117
Respuesta desde 8.8.8.8: bytes=32 tiempo=18ms TTL=117
Estadísticas de ping: Paquetes: enviados = 4, recibidos = 4, perdidos = 0 (0% perdidos)
Estado (Entorno Simulado): [X] Conectividad normal`;
    } else if (norm === "ipconfig /all && ping 8.8.8.8" || norm === "ipconfig /all y ping 8.8.8.8") {
      pruebaId = 8;
      salida = `DHCP habilitado: Sí | IPv4: 192.168.1.45 | DNS: 8.8.8.8
Ping a 8.8.8.8: 4 enviados, 4 recibidos, 0% perdidos (18ms)
Estado (Entorno Simulado): [X] Conectividad normal`;
    } else {
      salida = `'${limpio}' no se reconoce como un comando interno o externo, programa o archivo por lotes ejecutable.
Escribe 'help' para ver los comandos de diagnóstico disponibles.`;
    }

    if (pruebaId !== null) {
      estado.cmdEjecutados.add(pruebaId);
      document.getElementById("cmdCountBadge").textContent = `${estado.cmdEjecutados.size} / 8 pruebas verificadas`;
    }

    consola.textContent += `\n\nC:\\Windows\\System32> ${limpio}\n${salida}`;
    consola.scrollTop = consola.scrollHeight;
  }

  function iniciarControlesSoftware() {
    document.getElementById("btnRunOsInstall").addEventListener("click", () => {
      estado.osInstalado = true;
      renderSoftware();
      mostrarAviso("Windows 11 Pro 24H2 instalado en tabla GPT/UEFI.");
    });

    document.getElementById("btnInstallAllApps").addEventListener("click", () => {
      Object.keys(estado.appsInstaladas).forEach((k) => (estado.appsInstaladas[k] = true));
      renderSoftware();
      mostrarAviso("Controladores y aplicaciones instalados.");
    });

    const form = document.getElementById("cmdForm");
    const input = document.getElementById("cmdInput");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;
      if (!val.trim()) return;
      estado.historialCmd.push(val.trim());
      estado.indiceHistorial = estado.historialCmd.length;
      procesarComandoManual(val);
      input.value = "";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (estado.indiceHistorial > 0) {
          estado.indiceHistorial--;
          input.value = estado.historialCmd[estado.indiceHistorial];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (estado.indiceHistorial < estado.historialCmd.length - 1) {
          estado.indiceHistorial++;
          input.value = estado.historialCmd[estado.indiceHistorial];
        } else {
          estado.indiceHistorial = estado.historialCmd.length;
          input.value = "";
        }
      }
    });
  }

  // Exportación: Descargar PDF, Copiar y .TXT
  function renderVistaPreviaInforme() {
    document.getElementById("inlineReportPreview").innerHTML = window.generateReportHtml(estado, false);
  }

  function abrirModalInforme() {
    document.getElementById("modalReportBody").innerHTML = window.generateReportHtml(estado, false);
    document.getElementById("reportModal").classList.add("open");
  }

  function cerrarModalInforme() {
    document.getElementById("reportModal").classList.remove("open");
  }

  function descargarPdf() {
    const printRoot = document.getElementById("printRoot");
    printRoot.innerHTML = window.generateReportHtml(estado, false);

    const tituloOriginal = document.title;
    document.title = "Informe_Final_UBI_MOD603_Danitza_Guarachi";
    cerrarModalInforme();

    setTimeout(() => {
      window.print();
      document.title = tituloOriginal;
    }, 120);
  }

  async function copiarInformeEnriquecido() {
    const html = window.generateReportHtml(estado, false);
    const texto = window.generateReportPlainText(estado);
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        const item = new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([texto], { type: "text/plain" })
        });
        await navigator.clipboard.write([item]);
        mostrarAviso("Informe completo copiado con tablas. Pégalo (Ctrl+V) en Word.");
        return;
      }
    } catch (_) {
      // Fallback a texto plano
    }
    copiarTextoPlano();
  }

  async function copiarTextoPlano() {
    const texto = window.generateReportPlainText(estado);
    try {
      await navigator.clipboard.writeText(texto);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = texto;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    mostrarAviso("Texto del informe copiado al portapapeles.");
  }

  function descargarTxt() {
    const texto = window.generateReportPlainText(estado);
    const blob = new Blob(["\ufeff", texto], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Informe_Final_UBI_MOD603_Danitza_Guarachi.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    mostrarAviso("Archivo .TXT descargado.");
  }

  function iniciarExportacion() {
    document.getElementById("btnOpenReportTop").addEventListener("click", abrirModalInforme);
    document.getElementById("btnOpenReportSide").addEventListener("click", abrirModalInforme);
    document.getElementById("btnCloseModal").addEventListener("click", cerrarModalInforme);
    document.getElementById("reportModal").addEventListener("click", (e) => {
      if (e.target.id === "reportModal") cerrarModalInforme();
    });

    document.getElementById("btnModalDownloadPdf").addEventListener("click", descargarPdf);
    document.getElementById("btnDownloadPdfInline").addEventListener("click", descargarPdf);

    document.getElementById("btnModalCopyHtml").addEventListener("click", copiarInformeEnriquecido);
    document.getElementById("btnCopyHtmlInline").addEventListener("click", copiarInformeEnriquecido);

    document.getElementById("btnModalCopyTxt").addEventListener("click", copiarTextoPlano);
    document.getElementById("btnCopyTextInline").addEventListener("click", copiarTextoPlano);

    document.getElementById("btnModalDownloadTxt").addEventListener("click", descargarTxt);
    document.getElementById("btnDownloadTxtInline").addEventListener("click", descargarTxt);
  }

  function actualizarTodo() {
    renderFormularioComponentes();
    renderCompatibilidadYPresupuesto();
    renderSimuladorArmado();
    renderSoftware();
    if (document.getElementById("tab-informe").classList.contains("active")) {
      renderVistaPreviaInforme();
    }
  }

  iniciarTabs();
  iniciarControlesCostos();
  iniciarControles4D();
  iniciarControlesSoftware();
  iniciarExportacion();
  actualizarTodo();
})();
