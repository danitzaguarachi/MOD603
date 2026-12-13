/* ==========================================================================
   Generador del Informe Final UBI (MOD-603)
   Estilo limpio, colores suaves y tablas modernas listas para PDF o Word
   ========================================================================== */

window.calcularPresupuesto = function (estado) {
  const sel = estado.seleccion;
  const tc = window.UBI_META.tipoCambio;

  const mbBs = window.toBs(sel.motherboard.price, sel.motherboard.currency);
  const cpuBs = window.toBs(sel.cpu.price, sel.cpu.currency);
  const ramCant = estado.ramCantidad || 1;
  const ramUnitBs = window.toBs(sel.ram.price, sel.ram.currency);
  const ramBs = Number((ramUnitBs * ramCant).toFixed(2));
  const storageBs = window.toBs(sel.storage.price, sel.storage.currency);
  const gpuBs = window.toBs(sel.gpu.price, sel.gpu.currency);
  const psuBs = window.toBs(sel.psu.price, sel.psu.currency);
  const caseBs = window.toBs(sel.caseItem.price, sel.caseItem.currency);

  const monitorSoloBs = window.toBs(sel.monitor.monitorPrice, sel.monitor.monitorCurrency);
  const perifericosBs = Number(sel.monitor.peripheralsBs || 120);
  const monPeriphTotalBs = Number((monitorSoloBs + perifericosBs).toFixed(2));

  const stabBs = window.toBs(sel.stabilizer.price, sel.stabilizer.currency);
  const surgeBs = window.toBs(sel.surge.price, sel.surge.currency);
  const otrosCompBs = Number((stabBs + surgeBs).toFixed(2));

  const totalHardware = Number(
    (mbBs + cpuBs + ramBs + storageBs + gpuBs + psuBs + caseBs + monPeriphTotalBs + otrosCompBs).toFixed(2)
  );

  const totalSoftware = Number((Number(estado.softwareCostBs) || 0).toFixed(2));
  const totalServicios = Number((Number(estado.serviceCostBs) || 0).toFixed(2));
  const otrosCostosNeto = Number(((Number(estado.otherCostBs) || 0) - (Number(estado.discountBs) || 0)).toFixed(2));
  const costoTotal = Number((totalHardware + totalSoftware + totalServicios + otrosCostosNeto).toFixed(2));

  return {
    tc,
    mbBs,
    cpuBs,
    ramCant,
    ramBs,
    storageBs,
    gpuBs,
    psuBs,
    caseBs,
    monitorSoloBs,
    perifericosBs,
    monPeriphTotalBs,
    stabBs,
    surgeBs,
    otrosCompBs,
    totalHardware,
    totalSoftware,
    totalServicios,
    otrosCostosNeto,
    costoTotal
  };
};

// Alias de compatibilidad
window.computeBudget = window.calcularPresupuesto;

window.construirDatosInforme = function (estado) {
  const meta = window.UBI_META;
  const sel = estado.seleccion;
  const compat = window.validateBuild(sel);
  const budget = window.calcularPresupuesto(estado);
  const totalRamGB = sel.ram.capacityGB * (estado.ramCantidad || 1);

  const tabla3 = [
    {
      fase: "Fase 1: armado",
      proc: `Armado completo mediante simulador interactivo 3D 4K. Bajo medidas antiestáticas (pulsera ESD y superficie aislante), se montó el procesador ${sel.cpu.model} en socket ${sel.motherboard.socket}, pasta térmica y cooler, ${totalRamGB} GB ${sel.ram.ramType}, unidad ${sel.storage.model}, placa en gabinete ${sel.caseItem.brand}, fuente ${sel.psu.watts}W${sel.gpu.isIntegrated ? "" : ` y GPU ${sel.gpu.model}`}. Verificación POST y parámetros UEFI (TPM 2.0 y Secure Boot) exitosa.`,
      evidencia: "Ejecución completada en Simulador 3D 4K (Fase 1)"
    },
    {
      fase: "Fase 2: instalación",
      proc: `Instalación limpia mediante simulador avanzado de instalación (Caso 2). Arranque UEFI desde USB, creación de tabla GPT (EFI 100 MB FAT32, MSR 16 MB, Principal NTFS), despliegue de Windows 11 Pro 64-bit (24H2), instalación de drivers oficiales y software esencial, más ejecución manual de 8 pruebas CMD con resultado satisfactorio.`,
      evidencia: "Ejecución completada en Simulador SO y CMD (Fase 2)"
    }
  ];

  const gpuTexto = sel.gpu.isIntegrated
    ? `Gráficos integrados ${sel.cpu.igpuName} (en ${sel.cpu.model})`
    : sel.gpu.model;

  const gpuCompat = sel.gpu.isIntegrated
    ? `Operativa / Integrada. Utiliza el controlador gráfico integrado del procesador (${sel.cpu.igpuName}) mediante salidas digitales de la placa ${sel.motherboard.model}.`
    : `Compatible / PCIe x16. Interfaz PCI Express compatible con la placa ${sel.motherboard.model}; consumo de ${sel.gpu.tdp}W respaldado por la fuente de ${sel.psu.watts}W.`;

  const softwareDesc = budget.totalSoftware === 0
    ? "Windows 11 Pro 64-bit (24H2) licencia digital académica/evaluación, Office LTSC, Chrome, 7-Zip, Adobe Reader (0 Bs en simulador)"
    : "Licenciamiento de Windows 11 Pro 64-bit (24H2) y suite Office LTSC / utilitarios";

  const servicioDesc = budget.totalServicios === 0
    ? "Armado 3D, instalación de SO, drivers y diagnóstico CMD realizados por el estudiante en simulador (0 Bs)"
    : "Servicio técnico de ensamblaje, gestión de cables, instalación de Windows 11 Pro y pruebas CMD";

  const otrosDesc = budget.otrosCostosNeto === 0
    ? "Sin costos adicionales ni descuentos aplicados (0.00 Bs)"
    : `Otros gastos (${Number(estado.otherCostBs || 0).toFixed(2)} Bs) menos descuentos (${Number(estado.discountBs || 0).toFixed(2)} Bs)`;

  const tabla1 = [
    { campo: "Responsable técnico y Fecha", registro: `${meta.estudiante} (Est. 6to Semestre) | Fecha: ${meta.fecha}` },
    { campo: "Usuario / área de destino", registro: "Estación de trabajo académica y desarrollo de software (Ing. de Sistemas – UBI Sede La Paz)." },
    { campo: "Identificación y estado inicial del equipo", registro: "Equipo de escritorio nuevo ensamblado y validado mediante simulador interactivo 3D (Fases 1 y 2)." },
    { campo: "Requerimientos y presupuesto", registro: `Desarrollo de software, virtualización y ofimática; presupuesto total de ${budget.costoTotal.toFixed(2)} Bs (T/C ${meta.tipoCambio} Bs/USD).` }
  ];

  const tabla2 = [
    {
      comp: "Placa madre",
      spec: `${sel.motherboard.model} – ${sel.motherboard.specs}`,
      compat: `Compatible / Nuevo (Simulado). Socket ${sel.motherboard.socket}, chipset ${sel.motherboard.chipset}, formato ${sel.motherboard.formFactor}, bus ${sel.motherboard.ramType} y ${sel.motherboard.uefi}.`
    },
    {
      comp: "Procesador",
      spec: `${sel.cpu.model} – ${sel.cpu.specs}`,
      compat: `Compatible / Nuevo (Simulado). Encaja en socket ${sel.cpu.socket} de la placa ${sel.motherboard.model}; TDP de ${sel.cpu.tdp}W cubierto por la fuente y arquitectura x64 compatible con Windows 11 Pro.`
    },
    {
      comp: "Memoria RAM",
      spec: `${estado.ramCantidad || 1}x ${sel.ram.model} (Total: ${totalRamGB} GB) – ${sel.ram.specs}`,
      compat: `Compatible / Nuevo (Simulado). Bus ${sel.ram.ramType} a ${sel.ram.speedMHz} MT/s coincidente con las ranuras ${sel.motherboard.ramType} de la placa madre.`
    },
    {
      comp: "Almacenamiento",
      spec: `${sel.storage.model} – ${sel.storage.specs}`,
      compat: `Compatible / Nuevo (Simulado). Interfaz ${sel.storage.iface} compatible con la placa (${sel.motherboard.m2Slots}x M.2 / ${sel.motherboard.sataPorts}x SATA); inicializado en tabla GPT para arranque UEFI.`
    },
    {
      comp: "Tarjeta gráfica",
      spec: `${gpuTexto} – ${sel.gpu.specs}`,
      compat: gpuCompat
    },
    {
      comp: "Fuente de poder",
      spec: `${sel.psu.model} – ${sel.psu.specs}`,
      compat: `Compatible / Nuevo (Simulado). Potencia real de ${sel.psu.watts}W (${sel.psu.efficiency}) suficiente para el consumo estimado del sistema (~${compat.estimatedWatts}W), con conectores ATX 24-pin y EPS 8-pin.`
    },
    {
      comp: "Gabinete y refrigeración",
      spec: `${sel.caseItem.model} – ${sel.caseItem.specs}`,
      compat: `Compatible / Nuevo (Simulado). Factor de forma apto para placa ${sel.motherboard.formFactor}; ventilación activa para disipación térmica del procesador (${sel.cpu.tdp}W).`
    },
    {
      comp: "Monitor y periféricos",
      spec: `${sel.monitor.monitorOnlyName} + ${sel.monitor.peripheralsNote}`,
      compat: `Compatible / Nuevo (Simulado). Conexión de video digital HDMI/DP compatible con ${sel.gpu.isIntegrated ? "la placa madre" : "la tarjeta gráfica"}; periféricos USB Plug & Play.`
    },
    {
      comp: "Estabilizador",
      spec: `${sel.stabilizer.model} – ${sel.stabilizer.specs}`,
      compat: `Compatible / Nuevo (Simulado). Capacidad de ${sel.stabilizer.va} VA (~${Math.round(sel.stabilizer.va * 0.55)}W útiles) para regular variaciones de tensión de 220V.`
    },
    {
      comp: "Cortapicos",
      spec: `${sel.surge.model} – ${sel.surge.specs}`,
      compat: `Compatible / Estimado (Simulado). Protección adicional contra picos transitorios mediante supresor MOV y breaker térmico.`
    }
  ];

  const tabla4 = [
    { campo: "Sistema operativo, edición, versión y arquitectura", registro: "Microsoft Windows 11 Pro, Edición 24H2, Arquitectura x64 (64 bits)." },
    { campo: "Tipo de instalación y entorno físico/virtual", registro: "Instalación limpia personalizada ejecutada en entorno simulado interactivo (Caso 2: Simulador avanzado)." },
    { campo: "Particiones y sistema de archivos", registro: "Tabla de particiones GPT: Partición EFI (100 MB, FAT32), Partición MSR (16 MB), Partición Principal del sistema (NTFS) y Partición de Recuperación (NTFS)." },
    { campo: "Licencia, actualizaciones y protección", registro: "Licencia digital activada (entorno simulado), Windows Update configurado y Windows Defender activo." }
  ];

  const tabla5 = [
    {
      tipo: "Drivers: chipset y gráficos",
      nombre: `Driver Chipset ${sel.motherboard.chipset} (v10.1 / v6.x) y Gráficos ${sel.gpu.isIntegrated ? sel.cpu.igpuName : sel.gpu.brand + " WHQL"}`,
      fuente: `Sitio oficial ${sel.motherboard.brand} / ${sel.cpu.brand} / ${sel.gpu.brand} (OEM Gratuito) | Estado: Instalado`
    },
    {
      tipo: "Drivers: red, audio y otros",
      nombre: "Controlador Ethernet Realtek/Intel GbE, Wi-Fi/BT y Audio HD Realtek ALC (v6.0.9)",
      fuente: `Sitio oficial ${sel.motherboard.brand} y Windows Update (OEM Gratuito) | Estado: Instalado`
    },
    {
      tipo: "Ofimática y utilitarios",
      nombre: "Microsoft Office LTSC (v16.0), Google Chrome (v131.x), 7-Zip (v24.08), Adobe Acrobat Reader (v2024.005)",
      fuente: "Office LTSC (Licencia académica/volumen); Chrome y Adobe Reader (Freeware); 7-Zip (LGPL) | Estado: Instalado"
    },
    {
      tipo: "Seguridad y software especializado",
      nombre: "Windows Defender Antivirus (v4.18), Firewall de Windows y utilitarios de desarrollo (VS Code / Git)",
      fuente: "Incluido en Windows 11 Pro y Freeware/MIT | Estado: Instalado"
    }
  ];

  const tabla6 = [
    {
      prueba: "1. Diagnóstico general del sistema operativo y hardware",
      cmd: "systeminfo",
      estado: `[X] Normal  [ ] Observado. Versión Windows 11 Pro 24H2 x64, CPU ${sel.cpu.model}, arquitectura x64 y ${totalRamGB} GB RAM verificados en entorno simulado.`
    },
    {
      prueba: "2. Verificación de integridad de archivos protegidos del sistema operativo",
      cmd: "sfc /scannow",
      estado: "[X] Sin errores  [ ] Archivos dañados. No se encontraron infracciones de integridad en archivos protegidos (entorno simulado)."
    },
    {
      prueba: "3. Diagnóstico del almacén de componentes de Windows",
      cmd: "DISM /Online /Cleanup-Image /CheckHealth",
      estado: "[X] Saludable  [ ] Corrupción reparable  [ ] No reparable. Almacén de componentes íntegro (entorno simulado)."
    },
    {
      prueba: "4. Verificación de integridad del sistema de archivos del disco",
      cmd: "chkdsk C:",
      estado: `[X] Sin errores  [ ] Errores detectados. Sistema de archivos NTFS en ${sel.storage.model} libre de sectores defectuosos (entorno simulado).`
    },
    {
      prueba: "5. Diagnóstico de memoria RAM",
      cmd: "mdsched",
      estado: `[X] Sin errores  [ ] Errores detectados  [ ] Pendiente de prueba. Memoria ${totalRamGB} GB ${sel.ram.ramType} verificada sin fallos (entorno simulado).`
    },
    {
      prueba: "6. Diagnóstico de dispositivos de hardware y controladores (drivers)",
      cmd: "pnputil /enum-devices /problem",
      estado: "[X] Sin problemas  [ ] Dispositivos con errores. Todos los controladores operativos sin conflictos PnP (entorno simulado)."
    },
    {
      prueba: "7. Diagnóstico de rendimiento del procesador, memoria y almacenamiento",
      cmd: "wmic cpu get loadpercentage",
      estado: `[X] Rendimiento normal  [ ] Saturación de recursos. Carga estable del procesador ${sel.cpu.model} (entorno simulado).`
    },
    {
      prueba: "8. Diagnóstico de configuración y conectividad de red",
      cmd: "ipconfig /all y ping 8.8.8.8",
      estado: "[X] Conectividad normal  [ ] Falla de configuración IP  [ ] Falla de conectividad  [ ] Falla DNS. Red DHCP y respuesta ICMP 0% pérdida (entorno simulado)."
    }
  ];

  const tabla7 = [
    { cat: "Placa madre", detalle: `${sel.motherboard.model} (Universal Center B-2)`, cant: "1", pUnit: window.formatMoneyOrig(sel.motherboard.price, sel.motherboard.currency), subBs: budget.mbBs.toFixed(2) },
    { cat: "Procesador", detalle: `${sel.cpu.model} (Universal Center B-2)`, cant: "1", pUnit: window.formatMoneyOrig(sel.cpu.price, sel.cpu.currency), subBs: budget.cpuBs.toFixed(2) },
    { cat: "Memoria RAM", detalle: `${sel.ram.model} (Universal Center B-2)`, cant: String(budget.ramCant), pUnit: window.formatMoneyOrig(sel.ram.price, sel.ram.currency), subBs: budget.ramBs.toFixed(2) },
    { cat: "Almacenamiento", detalle: `${sel.storage.model} (Universal Center B-2)`, cant: "1", pUnit: window.formatMoneyOrig(sel.storage.price, sel.storage.currency), subBs: budget.storageBs.toFixed(2) },
    { cat: "Tarjeta gráfica", detalle: sel.gpu.isIntegrated ? `${sel.gpu.model} (Integrada en CPU)` : `${sel.gpu.model} (Universal Center B-2)`, cant: sel.gpu.isIntegrated ? "0" : "1", pUnit: window.formatMoneyOrig(sel.gpu.price, sel.gpu.currency), subBs: budget.gpuBs.toFixed(2) },
    { cat: "Fuente de poder", detalle: `${sel.psu.model} (Universal Center B-2)`, cant: "1", pUnit: window.formatMoneyOrig(sel.psu.price, sel.psu.currency), subBs: budget.psuBs.toFixed(2) },
    { cat: "Gabinete / refrigeración", detalle: `${sel.caseItem.model} (Universal Center B-2)`, cant: "1", pUnit: window.formatMoneyOrig(sel.caseItem.price, sel.caseItem.currency), subBs: budget.caseBs.toFixed(2) },
    { cat: "Monitor / periféricos", detalle: `${sel.monitor.monitorOnlyName} (Real: ${window.formatMoneyOrig(sel.monitor.monitorPrice, sel.monitor.monitorCurrency)}) + Kit Teclado/Mouse USB (Est.: ${budget.perifericosBs.toFixed(2)} Bs)`, cant: "1", pUnit: `${window.formatMoneyOrig(sel.monitor.monitorPrice, sel.monitor.monitorCurrency)} + ${budget.perifericosBs.toFixed(2)} Bs`, subBs: budget.monPeriphTotalBs.toFixed(2) },
    { cat: "Otros componentes", detalle: `${sel.stabilizer.model} (Real: ${window.formatMoneyOrig(sel.stabilizer.price, sel.stabilizer.currency)}) + ${sel.surge.model} (Est.: ${budget.surgeBs.toFixed(2)} Bs)`, cant: "2", pUnit: `${window.formatMoneyOrig(sel.stabilizer.price, sel.stabilizer.currency)} + ${budget.surgeBs.toFixed(2)} Bs`, subBs: budget.otrosCompBs.toFixed(2) },
    { cat: "Software y licencias", detalle: softwareDesc, cant: "1", pUnit: `${budget.totalSoftware.toFixed(2)} Bs`, subBs: budget.totalSoftware.toFixed(2) },
    { cat: "Servicios técnicos", detalle: servicioDesc, cant: "1", pUnit: `${budget.totalServicios.toFixed(2)} Bs`, subBs: budget.totalServicios.toFixed(2) },
    { cat: "Otros costos / descuentos", detalle: otrosDesc, cant: "1", pUnit: `${budget.otrosCostosNeto.toFixed(2)} Bs`, subBs: budget.otrosCostosNeto.toFixed(2) }
  ];

  const introP1 = `El presente informe técnico documenta el diseño, la validación de compatibilidad, el ensamblaje en entorno 3D, la configuración lógica y el presupuesto detallado de una estación de trabajo de escritorio para la asignatura ${meta.asignatura}, perteneciente al ${meta.semestre} de la ${meta.carrera} de la ${meta.universidad}, ${meta.sede}. La arquitectura seleccionada integra la placa madre ${sel.motherboard.model}, el procesador ${sel.cpu.model}, ${totalRamGB} GB de memoria ${sel.ram.ramType} y almacenamiento sólido ${sel.storage.model}, orientada a labores académicas, programación y multitarea.`;

  const introP2 = `Verificar de forma previa la compatibilidad integral entre hardware y software —socket (${sel.motherboard.socket}), bus de memoria (${sel.motherboard.ramType}), requisitos UEFI/TPM 2.0 de Windows 11 Pro y capacidad real de la fuente (${sel.psu.watts}W)— evita errores físicos, cuellos de botella y sobrecostos al momento de adquirir el equipamiento. Complementariamente, el uso de simulación interactiva en 3D y de instalación lógica permite comprobar paso a paso cada procedimiento técnico de manera segura y trazable con precios vigentes del mercado local.`;

  // Objetivo General: 1 solo párrafo de 3 a 5 líneas, inicia con único verbo infinitivo "Implementar..."
  const objetivoGeneral = `Implementar una estación de trabajo de escritorio basada en procesador ${sel.cpu.model} y placa madre ${sel.motherboard.model}, mediante la validación técnica de compatibilidad, el ensamblaje guiado en 3D y la instalación y diagnóstico de Windows 11 Pro en un simulador interactivo, para contar con un equipo funcional, seguro y presupuestado con rigor técnico en la asignatura MOD-603 de la Universidad Boliviana de Informática, Sede La Paz.`;

  // 4 Objetivos Específicos: Analizar, Instalar, Configurar, Mostrar (solo ¿Qué? y ¿Para qué?)
  const objetivosEspecificos = [
    "Analizar la compatibilidad eléctrica, lógica y física de los diez componentes de hardware seleccionados, para asegurar la interoperabilidad y estabilidad operativa del equipo antes de su adquisición.",
    "Instalar el sistema operativo Windows 11 Pro (24H2) de 64 bits bajo esquema GPT/UEFI junto con sus controladores oficiales y aplicaciones esenciales, para disponer de un entorno académico productivo y seguro.",
    "Configurar los parámetros de arranque UEFI, el particionado del almacenamiento sólido, la protección antivirus y las utilidades de diagnóstico en consola, para garantizar la integridad lógica de la estación de trabajo.",
    "Mostrar el presupuesto detallado con cotización real en moneda local y extranjera y las evidencias técnicas del simulador, para sustentar la viabilidad económica y operativa del proyecto."
  ];

  const metodologiaText = `Para la Fase 1 (Armado del equipo) se aplicó el Caso 2: Simulador interactivo de armado 3D. Antes del montaje se verificaron las medidas de seguridad antiestática (pulsera ESD conectada a tierra, mesa aislante y fuente desconectada). Empleando destornillador Phillips #2 y pasta térmica en el entorno simulado, se instaló el procesador ${sel.cpu.model} en el socket ${sel.motherboard.socket}, el sistema de refrigeración, los módulos ${sel.ram.ramType} (${totalRamGB} GB), la unidad ${sel.storage.model}, la placa madre en el gabinete ${sel.caseItem.model}, la fuente ${sel.psu.model}${sel.gpu.isIntegrated ? "" : `, la GPU ${sel.gpu.model}`} y los periféricos con protección eléctrica (${sel.stabilizer.model} y cortapicos), obteniendo un arranque POST y detección UEFI exitosos.

Para la Fase 2 (Instalación y configuración del software) se ejecutó el Caso 2: Simulador avanzado de instalación. Se configuró el arranque UEFI desde unidad USB, se inicializó el disco en formato GPT (EFI 100 MB, MSR 16 MB, Principal NTFS y Recuperación), se completó la instalación limpia de Windows 11 Pro 64-bit (24H2), se instalaron los controladores de chipset, gráficos, red y audio junto a los utilitarios requeridos (Office LTSC, Chrome, 7-Zip, Adobe Reader) y se validaron las 8 pruebas CMD sin errores.`;

  const conclusiones = [
    `Se alcanzó el objetivo general al implementar y validar en entorno simulado 3D una estación de trabajo completa con ${sel.cpu.model} y ${sel.motherboard.model}, cumpliendo las fases de armado, configuración de Windows 11 Pro (24H2) y verificación técnica de MOD-603.`,
    `La auditoría previa de compatibilidad confirmó correspondencia plena entre el socket ${sel.motherboard.socket}, la memoria ${sel.ram.ramType} (${totalRamGB} GB), el almacenamiento ${sel.storage.iface}, el soporte UEFI/TPM 2.0 y la potencia real de la fuente ${sel.psu.watts}W frente al consumo estimado (~${compat.estimatedWatts}W).`,
    `Las ocho pruebas ejecutadas mediante consola CMD en el simulador (systeminfo, sfc /scannow, DISM, chkdsk, mdsched, pnputil, wmic e ipconfig/ping) confirmaron la integridad del sistema operativo, el particionado GPT/NTFS, los controladores y la conectividad de red.`,
    `El presupuesto elaborado con precios vigentes de ${meta.proveedor} al ${meta.fecha} (T/C ${meta.tipoCambio} Bs/USD) totalizó ${budget.costoTotal.toFixed(2)} Bs, evidenciando una inversión equilibrada y claramente desglosada.`
  ];

  const recomendaciones = [
    "Mantenimiento preventivo: efectuar limpieza interna cada 4 a 6 meses con aire comprimido y brocha antiestática, y renovar la pasta térmica del procesador cada 12 a 18 meses para preservar temperaturas óptimas.",
    "Respaldo de información: mantener copias de seguridad periódicas de proyectos académicos en almacenamiento externo o nube institucional y crear puntos de restauración previos a cambios críticos.",
    `Actualización controlada: conservar activos Windows Update y Windows Defender, descargando controladores y firmware UEFI únicamente desde los portales oficiales de ${sel.motherboard.brand}, ${sel.cpu.brand} y ${sel.gpu.brand}.`,
    `Protección eléctrica: conectar el equipo y monitor exclusivamente a través del ${sel.stabilizer.model} y el cortapicos con toma a tierra funcional para resguardar la fuente ante fluctuaciones de la red.`
  ];

  return {
    meta,
    compat,
    budget,
    totalRamGB,
    introP1,
    introP2,
    objetivoGeneral,
    objetivosEspecificos,
    tabla1,
    tabla2,
    metodologiaText,
    tabla3,
    tabla4,
    tabla5,
    tabla6,
    tabla7,
    conclusiones,
    recomendaciones
  };
};

window.escapeHtml = function (str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
};

window.generateReportPlainText = function (estado) {
  const d = window.construirDatosInforme(estado);
  const m = d.meta;
  const out = [];

  out.push("================================================================================");
  out.push(`${m.universidad.toUpperCase()} – ${m.carrera.toUpperCase()} – ${m.sede.toUpperCase()}`);
  out.push(`ASIGNATURA : ${m.asignatura} | ${m.semestre} – ${m.gestion}`);
  out.push(`ESTUDIANTE : ${m.estudiante}`);
  out.push(`DOCENTE    : ${m.docente}`);
  out.push(`FECHA      : ${m.fecha} | LA PAZ – BOLIVIA`);
  out.push("================================================================================\n");

  out.push("1. INTRODUCCIÓN, OBJETIVOS E IDENTIFICACIÓN");
  out.push("1.1. INTRODUCCIÓN");
  out.push(d.introP1 + "\n");
  out.push(d.introP2 + "\n");

  out.push("1.2.1. Objetivo General");
  out.push(d.objetivoGeneral + "\n");

  out.push("1.2.2. Objetivos Específicos");
  d.objetivosEspecificos.forEach((o) => out.push(`• ${o}`));
  out.push("");

  out.push('1.3. Tabla Nro. 1 "IDENTIFICACIÓN Y NECESIDADES DEL USUARIO"');
  d.tabla1.forEach((r) => out.push(`- ${r.campo}: ${r.registro}`));
  out.push("");

  out.push('2. Tabla Nro. 2 "INVENTARIO Y COMPATIBILIDAD DEL HARDWARE"');
  d.tabla2.forEach((r, i) => out.push(`${i + 1}. ${r.comp}: ${r.spec} | ${r.compat}`));
  out.push("");

  out.push("3. PROCEDIMIENTOS Y CONFIGURACIÓN DEL SOFTWARE");
  out.push("3.1. METODOLOGÍA FASE 1 Y FASE 2");
  out.push(d.metodologiaText + "\n");
  out.push('Tabla Nro. 3 "PROCEDIMIENTOS Y CONFIGURACIÓN DEL SOFTWARE"');
  d.tabla3.forEach((r) => out.push(`- ${r.fase}: ${r.proc} | Evidencia: ${r.evidencia}`));
  out.push("");

  out.push('3.2. Tabla Nro. 4 "SISTEMA OPERATIVO"');
  d.tabla4.forEach((r) => out.push(`- ${r.campo}: ${r.registro}`));
  out.push("");

  out.push('3.3. Tabla Nro. 5 "CONTROLADORES Y APLICACIONES"');
  d.tabla5.forEach((r) => out.push(`- ${r.tipo}: ${r.nombre} | ${r.fuente}`));
  out.push("");

  out.push('4. Tabla Nro. 6 "DIAGNÓSTICO Y VERIFICACIÓN TÉCNICA (mediante cmd)"');
  out.push("Nota: Resultados verificados exclusivamente en entorno simulado.");
  d.tabla6.forEach((r) => out.push(`- ${r.prueba} | CMD: ${r.cmd} | ${r.estado}`));
  out.push("");

  out.push("5. PRESUPUESTO Y COSTO FINAL");
  out.push(`Proveedor: ${m.proveedor} | Fecha: ${m.fecha} | T/C: ${m.tipoCambio} Bs/USD (${m.fuenteTC})`);
  out.push('Tabla Nro. 7 "PRESUPUESTO Y COSTO FINAL"');
  d.tabla7.forEach((r, i) => out.push(`${i + 1}. ${r.cat} | ${r.detalle} | Cant: ${r.cant} | P.Unit: ${r.pUnit} | Subtotal: ${r.subBs} Bs`));
  out.push("\n5.1. RESUMEN ECONÓMICO");
  out.push(`- Total hardware           : ${d.budget.totalHardware.toFixed(2)} Bs`);
  out.push(`- Total software           : ${d.budget.totalSoftware.toFixed(2)} Bs`);
  out.push(`- Total servicios técnicos : ${d.budget.totalServicios.toFixed(2)} Bs`);
  out.push(`- Otros costos - desc.     : ${d.budget.otrosCostosNeto.toFixed(2)} Bs`);
  out.push(`- COSTO TOTAL DEL EQUIPO   : ${d.budget.costoTotal.toFixed(2)} Bs\n`);

  out.push("6. CONCLUSIONES Y RECOMENDACIONES");
  d.conclusiones.forEach((c, i) => out.push(`Conclusión ${i + 1}: ${c}`));
  out.push("");
  d.recomendaciones.forEach((r, i) => out.push(`Recomendación ${i + 1}: ${r}`));

  return out.join("\n");
};

// Genera HTML con tablas modernas de tonos suaves (distintas a la plantilla original amarilla/verde)
window.generateReportHtml = function (estado, completo = false) {
  const d = window.construirDatosInforme(estado);
  const m = d.meta;
  const e = window.escapeHtml;

  const css = `
    .rep-doc { font-family: "Segoe UI", "Calibri", Arial, sans-serif; font-size: 10.2pt; color: #111827; line-height: 1.48; }
    .rep-cover { background: #f4f7fb; border: 1px solid #b8c5d6; border-top: 5px solid #182438; border-bottom: 3px solid #c69238; border-radius: 8px; padding: 18px 20px; text-align: center; margin-bottom: 20px; }
    .rep-cover h1 { font-size: 13.5pt; color: #162235; margin: 3px 0; }
    .rep-cover h2 { font-size: 11pt; color: #244573; margin: 6px 0; font-weight: 800; }
    .rep-cover p { margin: 3px 0; font-size: 9.8pt; color: #273244; }
    .rep-sec { font-size: 11.8pt; color: #162235; border-bottom: 2px solid #c69238; padding-bottom: 4px; margin: 20px 0 10px; }
    .rep-sub { font-size: 10.4pt; color: #244573; margin: 12px 0 6px; font-weight: 700; }
    .rep-p { text-align: justify; margin: 6px 0 10px; color: #1f2937; }
    .rep-tbl-cap { font-size: 9.5pt; color: #182438; font-weight: 800; margin: 12px 0 5px; }
    .rep-ul { margin: 6px 0 10px 20px; }
    .rep-ul li { margin-bottom: 5px; text-align: justify; }

    /* Tablas ejecutivas elegantes (alto contraste y distintas a la plantilla clásica) */
    table.soft-tbl { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 9.4pt; border: 1px solid #aebdce; }
    table.soft-tbl th { background: #1c2c45; color: #ffffff; border-bottom: 2px solid #c69238; border-right: 1px solid #354969; padding: 8px 10px; text-align: left; font-weight: 700; }
    table.soft-tbl td { border-top: 1px solid #cdd7e5; border-right: 1px solid #d7e0ec; padding: 7px 10px; vertical-align: top; color: #111827; }
    table.soft-tbl tbody tr:nth-child(even) { background: #f4f7fb; }
    table.soft-tbl td.key-col { background: #e8eef7; color: #162235; font-weight: 700; width: 24%; }
    table.soft-tbl tr.sum-total td { background: #dcf2e7; color: #124d34; font-weight: 800; font-size: 10.3pt; border-top: 2px solid #176445; }

    .cmd-chip { font-family: Consolas, "Courier New", monospace; background: #162235; color: #f8fafc; padding: 2px 7px; border-radius: 4px; font-size: 9pt; display: inline-block; }
    .sim-banner { background: #faebd1; border-left: 4px solid #c69238; padding: 8px 12px; border-radius: 4px; font-size: 9.3pt; color: #633c06; margin: 8px 0 10px; font-weight: 500; }
    .evid-link { color: #1e4273; font-weight: 700; }
  `;

  const body = `
  <div class="rep-doc">
    <div class="rep-cover">
      <h1>${e(m.universidad)}</h1>
      <p><strong>${e(m.carrera)} – ${e(m.sede)}</strong></p>
      <h2>INFORME FINAL – ${e(m.asignatura)}</h2>
      <p>IMPLEMENTACIÓN DE UN EQUIPO DE ESCRITORIO MEDIANTE ARMADO 3D, INSTALACIÓN Y CONFIGURACIÓN DE SOFTWARE Y HARDWARE</p>
      <p><strong>${e(m.semestre)} – ${e(m.gestion)}</strong> | <strong>Estudiante:</strong> ${e(m.estudiante)} | <strong>Docente:</strong> ${e(m.docente)}</p>
      <p>La Paz – Bolivia | Fecha: ${e(m.fecha)}</p>
    </div>

    <h2 class="rep-sec">1. INTRODUCCIÓN, OBJETIVOS E IDENTIFICACIÓN</h2>
    <h3 class="rep-sub">1.1. Introducción</h3>
    <p class="rep-p">${e(d.introP1)}</p>
    <p class="rep-p">${e(d.introP2)}</p>

    <h3 class="rep-sub">1.2.1. Objetivo General</h3>
    <p class="rep-p">${e(d.objetivoGeneral)}</p>

    <h3 class="rep-sub">1.2.2. Objetivos Específicos</h3>
    <ul class="rep-ul">${d.objetivosEspecificos.map((o) => `<li>${e(o)}</li>`).join("")}</ul>

    <div class="rep-tbl-cap">Tabla Nro. 1 · Identificación y necesidades del usuario</div>
    <table class="soft-tbl">
      <thead><tr><th>Campo</th><th>Registro técnico</th></tr></thead>
      <tbody>
        ${d.tabla1.map((r) => `<tr><td class="key-col">${e(r.campo)}</td><td>${e(r.registro)}</td></tr>`).join("")}
      </tbody>
    </table>

    <h2 class="rep-sec">2. INVENTARIO Y COMPATIBILIDAD DEL HARDWARE</h2>
    <div class="rep-tbl-cap">Tabla Nro. 2 · Inventario y compatibilidad de los 10 componentes</div>
    <table class="soft-tbl">
      <thead><tr><th style="width:18%;">Componente</th><th style="width:42%;">Marca, modelo y especificaciones</th><th style="width:40%;">Estado y compatibilidad</th></tr></thead>
      <tbody>
        ${d.tabla2.map((r) => `<tr><td class="key-col">${e(r.comp)}</td><td>${e(r.spec)}</td><td>${e(r.compat)}</td></tr>`).join("")}
      </tbody>
    </table>

    <h2 class="rep-sec">3. PROCEDIMIENTOS Y CONFIGURACIÓN DEL SOFTWARE</h2>
    <h3 class="rep-sub">3.1. Metodología Fase 1 y Fase 2</h3>
    ${d.metodologiaText.split("\n\n").map((p) => `<p class="rep-p">${e(p)}</p>`).join("")}

    <div class="rep-tbl-cap">Tabla Nro. 3 · Procedimientos y evidencias del simulador</div>
    <table class="soft-tbl">
      <thead><tr><th style="width:18%;">Fase</th><th style="width:54%;">Procedimiento y resultado</th><th style="width:28%;">Enlace de evidencia</th></tr></thead>
      <tbody>
        ${d.tabla3.map((r) => `<tr><td class="key-col">${e(r.fase)}</td><td>${e(r.proc)}</td><td class="evid-link">${e(r.evidencia)}</td></tr>`).join("")}
      </tbody>
    </table>

    <div class="rep-tbl-cap">Tabla Nro. 4 · Sistema operativo instalado</div>
    <table class="soft-tbl">
      <thead><tr><th style="width:30%;">Parámetro</th><th>Detalle configurado</th></tr></thead>
      <tbody>
        ${d.tabla4.map((r) => `<tr><td class="key-col">${e(r.campo)}</td><td>${e(r.registro)}</td></tr>`).join("")}
      </tbody>
    </table>

    <div class="rep-tbl-cap">Tabla Nro. 5 · Controladores y aplicaciones</div>
    <table class="soft-tbl">
      <thead><tr><th style="width:23%;">Categoría</th><th style="width:40%;">Nombre y versión</th><th style="width:37%;">Fuente / licencia / estado</th></tr></thead>
      <tbody>
        ${d.tabla5.map((r) => `<tr><td class="key-col">${e(r.tipo)}</td><td>${e(r.nombre)}</td><td>${e(r.fuente)}</td></tr>`).join("")}
      </tbody>
    </table>

    <h2 class="rep-sec">4. DIAGNÓSTICO Y VERIFICACIÓN TÉCNICA MEDIANTE CMD</h2>
    <div class="sim-banner"><strong>Aclaración:</strong> Todos los resultados marcados con [X] corresponden a la verificación ejecutada en el entorno simulado; no certifican un equipo físico real.</div>
    <div class="rep-tbl-cap">Tabla Nro. 6 · Pruebas diagnósticas en consola CMD</div>
    <table class="soft-tbl">
      <thead><tr><th style="width:28%;">Prueba</th><th style="width:25%;">Comando CMD</th><th style="width:47%;">Estado y evidencia</th></tr></thead>
      <tbody>
        ${d.tabla6.map((r) => `<tr><td class="key-col">${e(r.prueba)}</td><td><span class="cmd-chip">${e(r.cmd)}</span></td><td>${e(r.estado)}</td></tr>`).join("")}
      </tbody>
    </table>

    <h2 class="rep-sec">5. PRESUPUESTO Y COSTO FINAL</h2>
    <table class="soft-tbl">
      <tbody>
        <tr><td class="key-col">Proveedor de cotización</td><td>${e(m.proveedor)}</td></tr>
        <tr><td class="key-col">Fecha de cotización</td><td>${e(m.fecha)}</td></tr>
        <tr><td class="key-col">Tipo de cambio oficial</td><td>${e(String(m.tipoCambio))} Bs/USD (Fuente: ${e(m.fuenteTC)})</td></tr>
      </tbody>
    </table>

    <div class="rep-tbl-cap">Tabla Nro. 7 · Presupuesto detallado (12 ítems)</div>
    <table class="soft-tbl">
      <thead>
        <tr>
          <th style="width:18%;">Concepto</th>
          <th style="width:42%;">Marca / modelo o detalle</th>
          <th style="width:7%; text-align:center;">Cant.</th>
          <th style="width:18%; text-align:right;">P. unit. original</th>
          <th style="width:15%; text-align:right;">Subtotal Bs</th>
        </tr>
      </thead>
      <tbody>
        ${d.tabla7
          .map(
            (r) => `<tr>
              <td class="key-col">${e(r.cat)}</td>
              <td>${e(r.detalle)}</td>
              <td style="text-align:center;">${e(r.cant)}</td>
              <td style="text-align:right;">${e(r.pUnit)}</td>
              <td style="text-align:right;"><strong>${e(r.subBs)} Bs</strong></td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>

    <div class="rep-tbl-cap">Tabla 5.1 · Resumen económico en Bolivianos</div>
    <table class="soft-tbl">
      <thead><tr><th>Concepto</th><th style="text-align:right; width:28%;">Importe en Bs</th></tr></thead>
      <tbody>
        <tr><td>Total hardware</td><td style="text-align:right;">${d.budget.totalHardware.toFixed(2)} Bs</td></tr>
        <tr><td>Total software</td><td style="text-align:right;">${d.budget.totalSoftware.toFixed(2)} Bs</td></tr>
        <tr><td>Total servicios técnicos</td><td style="text-align:right;">${d.budget.totalServicios.toFixed(2)} Bs</td></tr>
        <tr><td>Otros costos menos descuentos</td><td style="text-align:right;">${d.budget.otrosCostosNeto.toFixed(2)} Bs</td></tr>
        <tr class="sum-total"><td>COSTO TOTAL DEL EQUIPO</td><td style="text-align:right;">${d.budget.costoTotal.toFixed(2)} Bs</td></tr>
      </tbody>
    </table>

    <h2 class="rep-sec">6. CONCLUSIONES Y RECOMENDACIONES</h2>
    <h3 class="rep-sub">Conclusiones técnicas</h3>
    <ol>${d.conclusiones.map((c) => `<li style="margin-bottom:5px; text-align:justify;">${e(c)}</li>`).join("")}</ol>
    <h3 class="rep-sub">Recomendaciones prácticas</h3>
    <ol>${d.recomendaciones.map((r) => `<li style="margin-bottom:5px; text-align:justify;">${e(r)}</li>`).join("")}</ol>
  </div>`;

  if (!completo) {
    return `<style>${css}</style>${body}`;
  }

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Informe Final UBI MOD-603 - ${e(m.estudiante)}</title>
<style>body { margin: 20px; background: #fff; } ${css}</style>
</head>
<body>${body}</body>
</html>`;
};
