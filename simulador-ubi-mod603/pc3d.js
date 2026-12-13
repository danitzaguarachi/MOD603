/* ==========================================================================
   Motor 4D 4K UHD (3840x2160) para Simulación de Armado de Equipo / Servidor
   4ta Dimensión: Vista Explosiva en tiempo real, Flujo Térmico 3D, Energía y Órbita
   ========================================================================== */

class SimuladorPC4D {
  constructor(canvas, onTelemetryUpdate) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.onTelemetryUpdate = onTelemetryUpdate || (() => {});

    // Resolución interna real 4K UHD (3840 x 2160)
    this.canvas.width = 3840;
    this.canvas.height = 2160;
    this.factor4K = this.canvas.width / 760;

    // Cámara orbital
    this.yaw = -0.58;
    this.pitch = 0.26;
    this.zoom = 1.05;

    // Controles 4D
    this.explosion = 0;        // 0 = ensamblado, 1 = vista explosiva 4D
    this.autoRotar = false;
    this.mostrarFlujo = true;
    this.pasoDestacado = null;

    // Estado del hardware
    this.pasosCompletos = new Set();
    this.animaciones = {};
    this.seleccion = null;
    this.ramCantidad = 1;
    this.esCompatible = true;

    this.tiempo = 0;
    this.arrastrando = false;
    this.ultimoMouse = { x: 0, y: 0 };

    // Partículas de flujo de aire térmico (4ta dimensión temporal)
    this.particulas = Array.from({ length: 28 }, (_, i) => ({
      fase: i / 28,
      yOff: ((i * 37) % 130) - 60,
      zOff: ((i * 23) % 60) - 30
    }));

    this._iniciarEventos();
    this._bucleAnimacion();
  }

  actualizarEstado({ pasos, seleccion, ramCantidad, esCompatible }) {
    pasos.forEach((id) => {
      if (!this.pasosCompletos.has(id) && this.animaciones[id] === undefined) {
        this.animaciones[id] = 0;
      }
    });
    if (pasos.size === 0) {
      this.animaciones = {};
    }

    this.pasosCompletos = new Set(pasos);
    this.seleccion = seleccion;
    this.ramCantidad = ramCantidad || 1;
    this.esCompatible = esCompatible;
  }

  definirVista(preset) {
    if (preset === "isometrica") {
      this.yaw = -0.58;
      this.pitch = 0.26;
      this.zoom = 1.05;
    } else if (preset === "placa") {
      this.yaw = -0.10;
      this.pitch = 0.12;
      this.zoom = 1.35;
    } else if (preset === "escritorio") {
      this.yaw = -0.82;
      this.pitch = 0.34;
      this.zoom = 0.92;
    }
  }

  _iniciarEventos() {
    this.canvas.addEventListener("pointerdown", (e) => {
      this.arrastrando = true;
      this.autoRotar = false;
      this.ultimoMouse = { x: e.clientX, y: e.clientY };
      this.canvas.setPointerCapture(e.pointerId);
    });

    this.canvas.addEventListener("pointermove", (e) => {
      if (!this.arrastrando) return;
      const dx = e.clientX - this.ultimoMouse.x;
      const dy = e.clientY - this.ultimoMouse.y;
      this.yaw += dx * 0.009;
      this.pitch = Math.max(-0.55, Math.min(0.85, this.pitch + dy * 0.008));
      this.ultimoMouse = { x: e.clientX, y: e.clientY };
    });

    this.canvas.addEventListener("pointerup", () => {
      this.arrastrando = false;
    });

    this.canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? -0.07 : 0.07;
        this.zoom = Math.max(0.7, Math.min(1.65, this.zoom + factor));
      },
      { passive: false }
    );
  }

  proyectar(x, y, z) {
    const cosY = Math.cos(this.yaw);
    const sinY = Math.sin(this.yaw);
    const cosP = Math.cos(this.pitch);
    const sinP = Math.sin(this.pitch);

    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    const y2 = y * cosP - z1 * sinP;
    const z2 = y * sinP + z1 * cosP;

    const distancia = 530;
    const escala = (distancia / (distancia + z2)) * this.zoom * this.factor4K;

    return {
      sx: this.canvas.width * 0.5 + x1 * escala,
      sy: this.canvas.height * 0.54 - y2 * escala,
      depth: z2,
      escala
    };
  }

  crearCaja(cx, cy, cz, w, h, d, colores, etiqueta = null, destacado = false) {
    const hw = w / 2;
    const hh = h / 2;
    const hd = d / 2;

    const vertices = [
      { x: cx - hw, y: cy - hh, z: cz - hd },
      { x: cx + hw, y: cy - hh, z: cz - hd },
      { x: cx + hw, y: cy + hh, z: cz - hd },
      { x: cx - hw, y: cy + hh, z: cz - hd },
      { x: cx - hw, y: cy - hh, z: cz + hd },
      { x: cx + hw, y: cy - hh, z: cz + hd },
      { x: cx + hw, y: cy + hh, z: cz + hd },
      { x: cx - hw, y: cy + hh, z: cz + hd }
    ];

    const proyectados = vertices.map((v) => this.proyectar(v.x, v.y, v.z));

    const carasDef = [
      { idx: [4, 5, 6, 7], color: colores.front || colores.base },
      { idx: [1, 0, 3, 2], color: colores.back || colores.side || colores.base },
      { idx: [7, 6, 2, 3], color: colores.top || colores.base },
      { idx: [0, 1, 5, 4], color: colores.bottom || colores.side || colores.base },
      { idx: [5, 1, 2, 6], color: colores.right || colores.side || colores.base },
      { idx: [0, 4, 7, 3], color: colores.left || colores.side || colores.base }
    ];

    const caras = [];
    carasDef.forEach((c) => {
      const pts = c.idx.map((i) => proyectados[i]);
      const area =
        (pts[1].sx - pts[0].sx) * (pts[2].sy - pts[0].sy) -
        (pts[1].sy - pts[0].sy) * (pts[2].sx - pts[0].sx);
      if (area < 0) {
        const avgDepth = pts.reduce((acc, p) => acc + p.depth, 0) / 4;
        caras.push({
          pts,
          depth: avgDepth,
          color: c.color,
          stroke: destacado ? "#e2b257" : colores.stroke || "rgba(15, 23, 42, 0.45)",
          alpha: colores.alpha !== undefined ? colores.alpha : 1,
          destacado
        });
      }
    });

    if (etiqueta) {
      const centro = this.proyectar(cx, cy + hh + 13, cz);
      caras.push({
        isLabel: true,
        sx: centro.sx,
        sy: centro.sy,
        depth: centro.depth - 18,
        texto: etiqueta,
        destacado
      });
    }

    return caras;
  }

  crearGuia4D(x1, y1, z1, x2, y2, z2) {
    const p1 = this.proyectar(x1, y1, z1);
    const p2 = this.proyectar(x2, y2, z2);
    return [
      {
        isGuide: true,
        p1,
        p2,
        depth: (p1.depth + p2.depth) / 2 + 5
      }
    ];
  }

  crearVentilador(cx, cy, cz, radio, activo, colorMarco) {
    const c = this.proyectar(cx, cy, cz);
    return [
      {
        isFan: true,
        sx: c.sx,
        sy: c.sy,
        r: radio * c.escala,
        depth: c.depth - 2,
        activo,
        colorMarco
      }
    ];
  }

  _progresoPaso(pasoId) {
    if (!this.pasosCompletos.has(pasoId)) return -1;
    return this.animaciones[pasoId] ?? 1;
  }

  _dibujarRejillaEstudio() {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = "rgba(198, 146, 56, 0.14)";
    ctx.lineWidth = this.factor4K * 0.7;
    for (let x = -280; x <= 280; x += 56) {
      const a = this.proyectar(x, -145, -180);
      const b = this.proyectar(x, -145, 180);
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }
    for (let z = -180; z <= 180; z += 45) {
      const a = this.proyectar(-280, -145, z);
      const b = this.proyectar(280, -145, z);
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }
    ctx.restore();
  }

  _dibujarEscena() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Rejilla arquitectónica de estudio 4D
    this._dibujarRejillaEstudio();

    const elementos = [];
    const encendido = this.pasosCompletos.size === 8 && this.esCompatible;
    const tienePlaca = this.pasosCompletos.has(6);
    const exp = this.explosion;

    // Mesa técnica grafito oscuro
    elementos.push(
      ...this.crearCaja(-10, -139, 0, 450, 12, 238, {
        top: "#222f45",
        front: "#182233",
        side: "#121a28",
        stroke: "rgba(198, 146, 56, 0.28)"
      })
    );

    // Chasis elegante Grafito + Champán (Workstation / Servidor)
    elementos.push(
      ...this.crearCaja(-85, -12, -48, 166, 242, 8, {
        front: "#2a3950",
        top: "#3b4e6b",
        side: "#1e2a3c"
      }),
      ...this.crearCaja(-85, 107, 0, 166, 8, 104, {
        top: "#394b66",
        front: "#2a3950",
        side: "#202c3f"
      }),
      ...this.crearCaja(-85, -129, 0, 166, 8, 104, {
        top: "#2b3a52",
        front: "#1f2b3d",
        side: "#182231"
      }),
      // Frontal mesh servidor con moldura dorada
      ...this.crearCaja(-166, -12, 0, 10, 242, 104, {
        front: "#253349",
        left: "#1c2738",
        right: "#31425d",
        top: "#3b4e6b"
      }),
      ...this.crearCaja(-172, -12, 42, 3, 224, 5, {
        base: "#c69238"
      }),
      ...this.crearCaja(-4, -12, 0, 8, 242, 104, {
        front: "#2a3950",
        right: "#1d293b",
        top: "#3b4e6b"
      }),
      // Rack frontal de discos de servidor
      ...this.crearCaja(-146, -86, 0, 28, 66, 76, {
        front: "#32445e",
        top: "#415675",
        side: "#233146"
      }),
      // Botón Power LED
      ...this.crearCaja(-172, 90, 22, 3, 14, 10, {
        base: encendido ? "#34d399" : "#64748b"
      })
    );

    // PASO 1: Fuente ATX (explosión hacia la derecha/atrás)
    const pPsu = this._progresoPaso(1);
    if (pPsu >= 0) {
      const offX = (1 - pPsu) * 85 + exp * 46;
      const offZ = exp * 25;
      if (exp > 0.05) elementos.push(...this.crearGuia4D(-45, -98, 0, -45 + offX, -98, offZ));
      elementos.push(
        ...this.crearCaja(
          -45 + offX,
          -98,
          offZ,
          72,
          48,
          74,
          {
            top: "#475a75",
            front: "#324157",
            side: "#243042"
          },
          "Fuente ATX",
          this.pasoDestacado === 1
        )
      );
      if (tienePlaca && exp < 0.25) {
        const pulsoColor = encendido && Math.sin(this.tiempo * 4) > 0 ? "#d4a045" : "#4b5f7d";
        elementos.push(
          ...this.crearCaja(-38, -44, 20, 9, 62, 7, { base: pulsoColor }),
          ...this.crearCaja(-132, -32, -16, 6, 118, 6, { base: pulsoColor })
        );
      }
    }

    // PASO 6: Placa Madre Zafiro con disipadores metálicos
    const pMb = this._progresoPaso(6);
    const mbOffZ = (pMb >= 0 ? (1 - pMb) * 70 : 0) + exp * 28;
    if (pMb >= 0) {
      if (exp > 0.05) elementos.push(...this.crearGuia4D(-84, 5, -34, -84, 5, -34 + mbOffZ));
      elementos.push(
        ...this.crearCaja(
          -84,
          5,
          -34 + mbOffZ,
          132,
          164,
          6,
          {
            front: "#1f4273",
            top: "#2d5996",
            side: "#163054"
          },
          "Placa Madre",
          this.pasoDestacado === 6
        ),
        // VRM y Chipset champán/aluminio
        ...this.crearCaja(-44, 52, -26 + mbOffZ, 18, 48, 12, {
          front: "#94a3b8",
          top: "#cbd5e1",
          side: "#64748b"
        }),
        ...this.crearCaja(-82, 74, -26 + mbOffZ, 44, 14, 11, {
          front: "#94a3b8",
          top: "#cbd5e1",
          side: "#64748b"
        }),
        ...this.crearCaja(-115, -45, -26 + mbOffZ, 30, 30, 8, {
          front: "#c69238",
          top: "#dfb15b",
          side: "#9e7020"
        }),
        ...this.crearCaja(-62, -56, -28 + mbOffZ, 11, 11, 4, { base: "#e2e8f0" }),
        ...this.crearCaja(-140, 36, -26 + mbOffZ, 8, 34, 9, { base: "#1e293b" }),
        ...this.crearCaja(-75, -30, -28 + mbOffZ, 78, 7, 6, { base: "#cbd5e1" }),
        ...this.crearCaja(-75, -52, -28 + mbOffZ, 56, 5, 5, { base: "#94a3b8" })
      );
    }

    // PASO 2: Procesador (CPU)
    const pCpu = this._progresoPaso(2);
    if (pCpu >= 0) {
      const offZ = (1 - pCpu) * 65 + mbOffZ + exp * 26;
      if (exp > 0.05) elementos.push(...this.crearGuia4D(-78, 44, -24 + mbOffZ, -78, 44, -24 + offZ));
      elementos.push(
        ...this.crearCaja(
          -78,
          44,
          -24 + offZ,
          30,
          30,
          7,
          {
            front: "#d8dee9",
            top: "#eef2f7",
            side: "#9aa8bd"
          },
          "CPU",
          this.pasoDestacado === 2
        )
      );
    }

    // PASO 3: Cooler CPU con disipador y ventilador
    const pCooler = this._progresoPaso(3);
    if (pCooler >= 0) {
      const offZ = (1 - pCooler) * 75 + mbOffZ + exp * 58;
      if (exp > 0.05) elementos.push(...this.crearGuia4D(-78, 44, -6 + mbOffZ, -78, 44, -6 + offZ));
      elementos.push(
        ...this.crearCaja(
          -78,
          44,
          -6 + offZ,
          38,
          38,
          26,
          {
            front: "#64748b",
            top: "#94a3b8",
            side: "#475569"
          },
          "Cooler CPU",
          this.pasoDestacado === 3
        ),
        ...this.crearVentilador(-78, 44, 9 + offZ, 16, encendido, "#c69238")
      );
    }

    // PASO 4: Memoria RAM
    const pRam = this._progresoPaso(4);
    if (pRam >= 0) {
      const offZ = (1 - pRam) * 70 + mbOffZ + exp * 46;
      if (exp > 0.05) elementos.push(...this.crearGuia4D(-114, 42, -14 + mbOffZ, -114, 42, -14 + offZ));
      for (let i = 0; i < this.ramCantidad; i++) {
        const xSlot = -114 - i * 11;
        elementos.push(
          ...this.crearCaja(
            xSlot,
            42,
            -14 + offZ,
            6,
            54,
            24,
            {
              front: encendido ? "#289c72" : "#2e5e4e",
              top: encendido ? "#d4a045" : "#4b8570",
              side: "#1e4538"
            },
            i === 0 ? "RAM" : null,
            this.pasoDestacado === 4
          )
        );
      }
    }

    // PASO 5: SSD M.2 NVMe
    const pSsd = this._progresoPaso(5);
    if (pSsd >= 0) {
      const offZ = (1 - pSsd) * 60 + mbOffZ + exp * 38;
      if (exp > 0.05) elementos.push(...this.crearGuia4D(-84, -4, -25 + mbOffZ, -84, -4, -25 + offZ));
      elementos.push(
        ...this.crearCaja(
          -84,
          -4,
          -25 + offZ,
          48,
          14,
          5,
          {
            front: "#c69238",
            top: "#e2b257",
            side: "#8a621c"
          },
          "SSD M.2",
          this.pasoDestacado === 5
        )
      );
    }

    // PASO 7: Tarjeta Gráfica PCIe + Ventiladores frontales
    const pGpu = this._progresoPaso(7);
    if (pGpu >= 0) {
      const offZ = (1 - pGpu) * 80 + mbOffZ + exp * 68;
      const tieneDedicada = this.seleccion && !this.seleccion.gpu.isIntegrated;
      if (tieneDedicada) {
        if (exp > 0.05) elementos.push(...this.crearGuia4D(-84, -32, mbOffZ, -84, -32, offZ));
        elementos.push(
          ...this.crearCaja(
            -84,
            -32,
            offZ,
            110,
            19,
            50,
            {
              front: "#2d3c54",
              top: "#475c7d",
              side: "#1f2a3b"
            },
            "GPU PCIe",
            this.pasoDestacado === 7
          ),
          ...this.crearVentilador(-106, -32, 27 + offZ, 13, encendido, "#c69238"),
          ...this.crearVentilador(-62, -32, 27 + offZ, 13, encendido, "#c69238")
        );
      }
      elementos.push(
        ...this.crearVentilador(-158, 38, 0, 22, encendido, "#6086bd"),
        ...this.crearVentilador(-158, -28, 0, 22, encendido, "#6086bd")
      );
    }

    // Vidrio templado lateral
    elementos.push(
      ...this.crearCaja(-85, -12, 48 + exp * 92, 154, 228, 2, {
        base: "rgba(147, 197, 253, 0.12)",
        stroke: "rgba(198, 146, 56, 0.40)",
        alpha: 0.16
      })
    );

    // PASO 8: Monitor con UI simulada, Estabilizador y Cortapicos
    const pPer = this._progresoPaso(8);
    if (pPer >= 0) {
      const offY = (1 - pPer) * 45 + exp * 22;
      elementos.push(
        ...this.crearCaja(104, -125 + offY, 4, 62, 7, 46, {
          top: "#475569",
          front: "#334155",
          side: "#1e293b"
        }),
        ...this.crearCaja(104, -88 + offY, -10, 12, 66, 10, { base: "#334155" }),
        ...this.crearCaja(
          104,
          -14 + offY,
          0,
          148,
          94,
          9,
          {
            front: "#1f2937",
            top: "#374151",
            side: "#111827"
          },
          "Monitor",
          this.pasoDestacado === 8
        ),
        // Pantalla encendida con contraste elegante
        ...this.crearCaja(104, -14 + offY, 5, 136, 82, 2, {
          front: encendido ? "#2b5994" : "#334155"
        }),
        // Estabilizador AVR
        ...this.crearCaja(
          148,
          -106 + offY,
          56,
          44,
          44,
          52,
          {
            top: "#3b4e6b",
            front: "#28364d",
            side: "#1c2638"
          },
          "Estabilizador"
        ),
        // Cortapicos
        ...this.crearCaja(
          62,
          -124 + offY,
          72,
          76,
          10,
          22,
          {
            top: "#cbd5e1",
            front: "#94a3b8",
            side: "#64748b"
          },
          "Cortapicos"
        )
      );
    }

    // Ordenamos por profundidad
    elementos.sort((a, b) => b.depth - a.depth);
    const grosorBorde4K = Math.max(2, this.factor4K * 0.95);

    elementos.forEach((el) => {
      if (el.isGuide) {
        ctx.save();
        ctx.setLineDash([8 * this.factor4K, 6 * this.factor4K]);
        ctx.strokeStyle = "rgba(212, 160, 69, 0.72)";
        ctx.lineWidth = 1.6 * this.factor4K;
        ctx.beginPath();
        ctx.moveTo(el.p1.sx, el.p1.sy);
        ctx.lineTo(el.p2.sx, el.p2.sy);
        ctx.stroke();
        ctx.restore();
      } else if (el.isFan) {
        this._dibujarVentiladorCanvas(el);
      } else if (el.isLabel) {
        this._dibujarEtiquetaCanvas(el);
      } else {
        ctx.save();
        ctx.globalAlpha = el.alpha;
        ctx.beginPath();
        ctx.moveTo(el.pts[0].sx, el.pts[0].sy);
        for (let i = 1; i < el.pts.length; i++) {
          ctx.lineTo(el.pts[i].sx, el.pts[i].sy);
        }
        ctx.closePath();
        ctx.fillStyle = el.color;
        ctx.fill();
        ctx.strokeStyle = el.stroke;
        ctx.lineWidth = el.destacado ? grosorBorde4K * 1.9 : grosorBorde4K;
        ctx.stroke();
        ctx.restore();
      }
    });

    // Flujo térmico 4D (partículas de aire entrando frío y saliendo cálido)
    if (this.mostrarFlujo && encendido) {
      this._dibujarFlujoTermico();
    }
  }

  _dibujarFlujoTermico() {
    const ctx = this.ctx;
    const f = this.factor4K;
    ctx.save();
    this.particulas.forEach((p) => {
      const progreso = (p.fase + this.tiempo * 0.28) % 1;
      const x = -165 + progreso * 162;
      const y = p.yOff;
      const z = p.zOff;
      const pos = this.proyectar(x, y, z);

      // Transición térmica: azul fresco (entrada) -> champán/ámbar (salida)
      const esCaliente = progreso > 0.55;
      ctx.beginPath();
      ctx.arc(pos.sx, pos.sy, 3.2 * f, 0, Math.PI * 2);
      ctx.fillStyle = esCaliente ? "rgba(226, 178, 87, 0.85)" : "rgba(96, 165, 250, 0.85)";
      ctx.fill();
    });
    ctx.restore();
  }

  _dibujarVentiladorCanvas(el) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(el.sx, el.sy);
    ctx.beginPath();
    ctx.arc(0, 0, el.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
    ctx.fill();
    ctx.lineWidth = Math.max(3, this.factor4K * 1.5);
    ctx.strokeStyle = el.activo ? "#34d399" : el.colorMarco;
    ctx.stroke();

    const angBase = el.activo ? this.tiempo * 5.6 : 0.4;
    for (let i = 0; i < 7; i++) {
      const a = angBase + (i * Math.PI * 2) / 7;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * el.r * 0.86, Math.sin(a) * el.r * 0.86);
      ctx.strokeStyle = el.activo ? "#cbd5e1" : "#64748b";
      ctx.lineWidth = Math.max(2, el.r * 0.13);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, 0, el.r * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = el.activo ? "#c69238" : "#94a3b8";
    ctx.fill();
    ctx.restore();
  }

  _dibujarEtiquetaCanvas(el) {
    const ctx = this.ctx;
    const f = this.factor4K;
    ctx.save();
    ctx.font = `700 ${Math.round(11 * f)}px Segoe UI, sans-serif`;
    const padX = 7 * f;
    const alto = 18 * f;
    const ancho = ctx.measureText(el.texto).width + padX * 2;
    const x = el.sx - ancho / 2;
    const y = el.sy - alto;

    ctx.fillStyle = el.destacado ? "rgba(198, 146, 56, 0.96)" : "rgba(17, 24, 39, 0.90)";
    ctx.strokeStyle = el.destacado ? "#ffffff" : "rgba(198, 146, 56, 0.75)";
    ctx.lineWidth = 1.2 * f;
    ctx.beginPath();
    ctx.roundRect(x, y, ancho, alto, 5 * f);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = el.destacado ? "#111827" : "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(el.texto, el.sx, y + alto * 0.52);
    ctx.restore();
  }

  _bucleAnimacion() {
    this.tiempo += 0.03;
    if (this.autoRotar && !this.arrastrando) {
      this.yaw += 0.0055;
    }

    Object.keys(this.animaciones).forEach((k) => {
      if (this.animaciones[k] < 1) {
        this.animaciones[k] = Math.min(1, this.animaciones[k] + 0.045);
      }
    });

    this._dibujarEscena();
    this.onTelemetryUpdate(this.tiempo);
    requestAnimationFrame(() => this._bucleAnimacion());
  }
}

window.SimuladorPC4D = SimuladorPC4D;
window.SimuladorPC3D = SimuladorPC4D;
