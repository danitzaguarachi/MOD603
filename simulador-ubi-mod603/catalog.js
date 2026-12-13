// Catálogo oficial basado en proforma: Galería Universal Center – Local B-2 (La Paz, Bolivia)
// Tipo de cambio aplicado: 12.00 Bs/USD

function obtenerFechaActualFormato() {
  const hoy = new Date();
  const dd = String(hoy.getDate()).padStart(2, "0");
  const mm = String(hoy.getMonth() + 1).padStart(2, "0");
  const yyyy = hoy.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

window.UBI_META = {
  universidad: "Universidad Boliviana de Informática",
  carrera: "Carrera de Ingeniería de Sistemas",
  sede: "Sede La Paz",
  asignatura: "MOD-603 (Mantenimiento y Hardware de Computadoras)",
  semestre: "6to Semestre",
  gestion: "Gestión II-2026",
  estudiante: "Danitza Aisha Guarachi Tola",
  docente: "Mg. Sc. Marco Antonio Dorado Gómez",
  proveedor: "Galería Universal Center – Local B-2 (La Paz, Bolivia)",
  fecha: obtenerFechaActualFormato(),
  tipoCambio: 12,
  fuenteTC: "Tipo de cambio paralelo/referencial (12.00 Bs/USD)"
};

window.UBI_CATALOG = {
  motherboards: [
    {
      id: "mb-a520m-a-pro",
      brand: "MSI",
      model: "MSI A520M-A PRO",
      platform: "AMD",
      socket: "AM4",
      chipset: "AMD A520",
      ramType: "DDR4",
      maxRamSpeed: 3200,
      formFactor: "Micro-ATX",
      m2Slots: 1,
      sataPorts: 4,
      uefi: "UEFI AMI BIOS con soporte TPM 2.0 (fTPM) y Secure Boot",
      specs: "Socket AM4, Chipset A520, 2x DDR4 hasta 64 GB (3200 MHz), 1x M.2 NVMe PCIe 3.0 x4, 4x SATA 6Gb/s, PCIe 3.0 x16, HDMI/DVI-D, LAN GbE",
      price: 800,
      currency: "Bs",
      estimated: false
    },
    {
      id: "mb-prime-a520m-k",
      brand: "ASUS",
      model: "ASUS PRIME A520M-K",
      platform: "AMD",
      socket: "AM4",
      chipset: "AMD A520",
      ramType: "DDR4",
      maxRamSpeed: 3200,
      formFactor: "Micro-ATX",
      m2Slots: 1,
      sataPorts: 4,
      uefi: "UEFI BIOS ASUS con fTPM 2.0 y Secure Boot",
      specs: "Socket AM4, Chipset A520, 2x DDR4 hasta 64 GB (4600 OC / 3200 MHz), 1x M.2 PCIe 3.0 x4, 4x SATA III, PCIe 3.0 x16, HDMI/VGA",
      price: 75,
      currency: "USD",
      estimated: false
    },
    {
      id: "mb-b550-phantom-wifi",
      brand: "ASRock",
      model: "ASROCK B550 PHANTOM GAMING WIFI",
      platform: "AMD",
      socket: "AM4",
      chipset: "AMD B550",
      ramType: "DDR4",
      maxRamSpeed: 3600,
      formFactor: "ATX",
      m2Slots: 2,
      sataPorts: 6,
      uefi: "UEFI BIOS ASRock con fTPM 2.0, Resizable BAR y Wi-Fi integrado",
      specs: "Socket AM4, Chipset B550, 4x DDR4 Dual Channel (3200/3600+ MHz), PCIe 4.0 x16, 2x M.2 (Hyper M.2 PCIe 4.0), Wi-Fi ac + BT, LAN GbE",
      price: 1350,
      currency: "Bs",
      estimated: false
    },
    {
      id: "mb-prime-b650m-a",
      brand: "ASUS",
      model: "ASUS PRIME B650M-A II DDR5 AM5",
      platform: "AMD",
      socket: "AM5",
      chipset: "AMD B650",
      ramType: "DDR5",
      maxRamSpeed: 6400,
      formFactor: "Micro-ATX",
      m2Slots: 2,
      sataPorts: 4,
      uefi: "UEFI BIOS ASUS con EXPO, fTPM 2.0 y Secure Boot nativo Windows 11",
      specs: "Socket AM5, Chipset B650, 4x DDR5 Dual Channel hasta 128 GB, 2x M.2 (PCIe 5.0/4.0), PCIe 4.0 x16, LAN 2.5Gb, HDMI/DP/VGA",
      price: 165,
      currency: "USD",
      estimated: false
    },
    {
      id: "mb-tuf-a620m-wifi",
      brand: "ASUS",
      model: "ASUS TUF A620M-PLUS WIFI DDR5",
      platform: "AMD",
      socket: "AM5",
      chipset: "AMD A620",
      ramType: "DDR5",
      maxRamSpeed: 6000,
      formFactor: "Micro-ATX",
      m2Slots: 2,
      sataPorts: 4,
      uefi: "UEFI BIOS TUF Gaming con EXPO, TPM 2.0 y Secure Boot",
      specs: "Socket AM5, Chipset A620, 4x DDR5 Dual Channel, 2x M.2 PCIe 4.0 x4, PCIe 4.0 x16, Wi-Fi 6 + Realtek 2.5Gb LAN",
      price: 90,
      currency: "USD",
      estimated: false
    },
    {
      id: "mb-prime-h610m-f",
      brand: "ASUS",
      model: "ASUS PRIME H610M-F DDR4 (12va y 13va)",
      platform: "Intel",
      socket: "LGA1700",
      chipset: "Intel H610",
      ramType: "DDR4",
      maxRamSpeed: 3200,
      formFactor: "Micro-ATX",
      m2Slots: 1,
      sataPorts: 4,
      uefi: "UEFI BIOS ASUS con Intel PTT (TPM 2.0) y Secure Boot",
      specs: "Socket LGA1700, Chipset H610, 2x DDR4 3200 MHz hasta 64 GB, 1x M.2 PCIe 3.0 x4, 4x SATA 6Gb/s, PCIe 4.0 x16, HDMI/VGA",
      price: 90,
      currency: "USD",
      estimated: false
    },
    {
      id: "mb-pro-b760m-p-ddr4",
      brand: "MSI",
      model: "MSI PRO B760M-P DDR4 (12va, 13va, 14va)",
      platform: "Intel",
      socket: "LGA1700",
      chipset: "Intel B760",
      ramType: "DDR4",
      maxRamSpeed: 3200,
      formFactor: "Micro-ATX",
      m2Slots: 2,
      sataPorts: 4,
      uefi: "UEFI Click BIOS 5 con Intel PTT (TPM 2.0), XMP y Secure Boot",
      specs: "Socket LGA1700, Chipset B760, 4x DDR4 Dual Channel hasta 128 GB, 2x M.2 PCIe 4.0 x4, PCIe 4.0 x16, HDMI/DP/VGA, LAN GbE",
      price: 106,
      currency: "USD",
      estimated: false
    },
    {
      id: "mb-b760m-gaming-wifi-ddr5",
      brand: "MSI",
      model: "MSI B760M GAMING PLUS WIFI DDR5 (12va, 13va, 14va)",
      platform: "Intel",
      socket: "LGA1700",
      chipset: "Intel B760",
      ramType: "DDR5",
      maxRamSpeed: 6800,
      formFactor: "Micro-ATX",
      m2Slots: 2,
      sataPorts: 4,
      uefi: "UEFI Click BIOS 5 con Intel PTT (TPM 2.0), XMP 3.0 y Secure Boot",
      specs: "Socket LGA1700, Chipset B760, 4x DDR5 Dual Channel hasta 192 GB, 2x M.2 Gen4, PCIe 4.0 x16, Wi-Fi 6E + LAN 2.5G",
      price: 145,
      currency: "USD",
      estimated: false
    },
    {
      id: "mb-b860-gaming-ultra",
      brand: "MSI",
      model: "MSI B860 GAMING PLUS WIFI DDR5 (ULTRA)",
      platform: "Intel",
      socket: "LGA1851",
      chipset: "Intel B860",
      ramType: "DDR5",
      maxRamSpeed: 8600,
      formFactor: "ATX",
      m2Slots: 3,
      sataPorts: 4,
      uefi: "UEFI Click BIOS X con Intel PTT (TPM 2.0), XMP 3.0 y Secure Boot",
      specs: "Socket LGA1851 (Core Ultra Serie 200), Chipset B860, 4x DDR5, 3x M.2 (PCIe 5.0/4.0), PCIe 5.0 x16, Wi-Fi 7 + LAN 5G",
      price: 210,
      currency: "USD",
      estimated: false
    }
  ],

  cpus: [
    {
      id: "cpu-r3-3200g",
      brand: "AMD",
      model: "AMD RYZEN 3 3200G (3ra Generación)",
      platform: "AMD",
      socket: "AM4",
      hasIGPU: true,
      igpuName: "Radeon Vega 8 Graphics",
      tdp: 65,
      specs: "4 núcleos / 4 hilos, 3.6 GHz base / 4.0 GHz boost, gráficos integrados Radeon Vega 8, TDP 65W, Socket AM4",
      price: 80,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-r5-5600",
      brand: "AMD",
      model: "AMD RYZEN 5 5600 (5ta Generación)",
      platform: "AMD",
      socket: "AM4",
      hasIGPU: false,
      igpuName: "Requiere GPU dedicada",
      tdp: 65,
      specs: "6 núcleos / 12 hilos, 3.5 GHz base / 4.4 GHz boost, 32 MB L3 Caché, PCIe 4.0, TDP 65W, Socket AM4 (sin iGPU)",
      price: 120,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-r5-5600gt",
      brand: "AMD",
      model: "AMD RYZEN 5 5600GT (5ta Generación)",
      platform: "AMD",
      socket: "AM4",
      hasIGPU: true,
      igpuName: "Radeon Graphics 7 núcleos",
      tdp: 65,
      specs: "6 núcleos / 12 hilos, 3.6 GHz base / 4.6 GHz boost, 16 MB L3 Caché, Radeon Graphics integrada, TDP 65W, Socket AM4",
      price: 2100,
      currency: "Bs",
      estimated: false
    },
    {
      id: "cpu-r7-5700x",
      brand: "AMD",
      model: "AMD RYZEN 7 5700X (5ta Generación OEM)",
      platform: "AMD",
      socket: "AM4",
      hasIGPU: false,
      igpuName: "Requiere GPU dedicada",
      tdp: 65,
      specs: "8 núcleos / 16 hilos, 3.4 GHz base / 4.6 GHz boost, 32 MB L3 Caché, TDP 65W, Socket AM4 (sin iGPU)",
      price: 200,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-r5-8600g",
      brand: "AMD",
      model: "AMD RYZEN 5 8600G (8va Generación)",
      platform: "AMD",
      socket: "AM5",
      hasIGPU: true,
      igpuName: "AMD Radeon 760M",
      tdp: 65,
      specs: "6 núcleos / 12 hilos Zen 4, 4.3 GHz base / 5.0 GHz boost, NPU Ryzen AI, iGPU Radeon 760M, TDP 65W, Socket AM5",
      price: 180,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-r7-8700g",
      brand: "AMD",
      model: "AMD RYZEN 7 8700G (8va Generación)",
      platform: "AMD",
      socket: "AM5",
      hasIGPU: true,
      igpuName: "AMD Radeon 780M",
      tdp: 65,
      specs: "8 núcleos / 16 hilos Zen 4, 4.2 GHz base / 5.1 GHz boost, NPU Ryzen AI, iGPU Radeon 780M, TDP 65W, Socket AM5",
      price: 260,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-r5-9600x",
      brand: "AMD",
      model: "AMD RYZEN 5 9600X",
      platform: "AMD",
      socket: "AM5",
      hasIGPU: true,
      igpuName: "AMD Radeon Graphics (2 CU)",
      tdp: 65,
      specs: "6 núcleos / 12 hilos Zen 5, 3.9 GHz base / 5.4 GHz boost, 32 MB L3 Caché, iGPU básica integrada, TDP 65W, Socket AM5",
      price: 385,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-i3-12100",
      brand: "Intel",
      model: "INTEL CORE i3 12100 (12va Generación)",
      platform: "Intel",
      socket: "LGA1700",
      hasIGPU: true,
      igpuName: "Intel UHD Graphics 730",
      tdp: 60,
      specs: "4 núcleos / 8 hilos, 3.3 GHz base / 4.3 GHz turbo, 12 MB Smart Cache, Intel UHD 730, TDP 60W, Socket LGA1700",
      price: 1200,
      currency: "Bs",
      estimated: false
    },
    {
      id: "cpu-i5-12400",
      brand: "Intel",
      model: "INTEL CORE i5 12400 (12va Generación)",
      platform: "Intel",
      socket: "LGA1700",
      hasIGPU: true,
      igpuName: "Intel UHD Graphics 730",
      tdp: 65,
      specs: "6 núcleos / 12 hilos, 2.5 GHz base / 4.4 GHz turbo, 18 MB Smart Cache, Intel UHD 730, TDP 65W, Socket LGA1700",
      price: 220,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-i5-13400f",
      brand: "Intel",
      model: "INTEL CORE i5 13400F (13va Generación)",
      platform: "Intel",
      socket: "LGA1700",
      hasIGPU: false,
      igpuName: "Requiere GPU dedicada",
      tdp: 65,
      specs: "10 núcleos (6P+4E) / 16 hilos, hasta 4.6 GHz turbo, 20 MB Smart Cache, TDP 65W, Socket LGA1700 (sin iGPU)",
      price: 200,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-i5-14400",
      brand: "Intel",
      model: "INTEL CORE i5 14400 (14va Generación)",
      platform: "Intel",
      socket: "LGA1700",
      hasIGPU: true,
      igpuName: "Intel UHD Graphics 730",
      tdp: 65,
      specs: "10 núcleos (6P+4E) / 16 hilos, hasta 4.7 GHz turbo, 20 MB Smart Cache, Intel UHD 730, TDP 65W, Socket LGA1700",
      price: 220,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-i7-14700",
      brand: "Intel",
      model: "INTEL CORE i7 14700 (14va Generación BOX)",
      platform: "Intel",
      socket: "LGA1700",
      hasIGPU: true,
      igpuName: "Intel UHD Graphics 770",
      tdp: 65,
      specs: "20 núcleos (8P+12E) / 28 hilos, hasta 5.4 GHz turbo, 33 MB Smart Cache, Intel UHD 770, Socket LGA1700",
      price: 430,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-ultra5-225",
      brand: "Intel",
      model: "INTEL CORE ULTRA 5 225",
      platform: "Intel",
      socket: "LGA1851",
      hasIGPU: true,
      igpuName: "Intel Graphics (Xe-LPG)",
      tdp: 65,
      specs: "10 núcleos (6P+4E) / 10 hilos, hasta 4.9 GHz, NPU Intel AI Boost, Intel Graphics integrada, TDP 65W, Socket LGA1851",
      price: 205,
      currency: "USD",
      estimated: false
    },
    {
      id: "cpu-ultra5-245k",
      brand: "Intel",
      model: "INTEL CORE ULTRA 5 245K",
      platform: "Intel",
      socket: "LGA1851",
      hasIGPU: true,
      igpuName: "Intel Graphics (Xe-LPG)",
      tdp: 125,
      specs: "14 núcleos (6P+8E) / 14 hilos, hasta 5.2 GHz, NPU integrada, Intel Graphics, TDP 125W, Socket LGA1851",
      price: 230,
      currency: "USD",
      estimated: false
    }
  ],

  rams: [
    {
      id: "ram-ddr4-8gb-hiksemi",
      brand: "Hiksemi",
      model: "DDR4 8 GB 3200 MHz HIKSEMI C/D",
      ramType: "DDR4",
      capacityGB: 8,
      speedMHz: 3200,
      specs: "Módulo UDIMM DDR4 8 GB (1x8 GB), bus 3200 MT/s con disipador térmico de aluminio",
      price: 800,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ram-ddr4-8gb-rgb",
      brand: "Genérica / Gamer",
      model: "DDR4 8 GB 3600 MHz CON DISIPADOR RGB",
      ramType: "DDR4",
      capacityGB: 8,
      speedMHz: 3600,
      specs: "Módulo UDIMM DDR4 8 GB (1x8 GB), bus 3600 MT/s con disipador térmico RGB",
      price: 900,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ram-ddr4-16gb-3200",
      brand: "Genérica / C/D",
      model: "DDR4 16 GB CON DISIPADOR 3200 MHz C/D",
      ramType: "DDR4",
      capacityGB: 16,
      speedMHz: 3200,
      specs: "Módulo UDIMM DDR4 16 GB, bus 3200 MT/s, CL16/CL22, con disipador pasivo de calor",
      price: 1400,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ram-ddr4-16gb-rgb",
      brand: "Genérica / RGB",
      model: "DDR4 16 GB RGB CON DISIPADOR",
      ramType: "DDR4",
      capacityGB: 16,
      speedMHz: 3200,
      specs: "Módulo UDIMM DDR4 16 GB, bus 3200 MT/s con disipador metálico e iluminación RGB",
      price: 1500,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ram-ddr5-16gb-adata",
      brand: "ADATA",
      model: "DDR5 16 GB ADATA S/D",
      ramType: "DDR5",
      capacityGB: 16,
      speedMHz: 4800,
      specs: "Módulo UDIMM DDR5 16 GB (1x16 GB), 4800-5600 MT/s, PMIC integrado y ECC on-die",
      price: 2300,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ram-ddr5-16gb-cd",
      brand: "ADATA / Kingston",
      model: "DDR5 16 GB CON DISIPADOR",
      ramType: "DDR5",
      capacityGB: 16,
      speedMHz: 5600,
      specs: "Módulo UDIMM DDR5 16 GB, 5600 MT/s, con disipador térmico de aluminio, perfil XMP/EXPO",
      price: 2650,
      currency: "Bs",
      estimated: false
    }
  ],

  storages: [
    {
      id: "ssd-m2-256-dato",
      brand: "DATO",
      model: "M.2 256 GB DATO",
      iface: "M.2",
      capacityGB: 256,
      specs: "Unidad SSD formato M.2 2280 de 256 GB de capacidad, interfaz PCIe/NVMe para arranque rápido",
      price: 600,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ssd-m2-512-lexar",
      brand: "Lexar",
      model: "M.2 512 GB LEXAR",
      iface: "M.2",
      capacityGB: 512,
      specs: "Unidad de estado sólido SSD M.2 2280 NVMe PCIe Gen3 x4 de 512 GB, lectura hasta 3300 MB/s",
      price: 1000,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ssd-m2-500-nv3",
      brand: "Kingston",
      model: "M.2 500 GB KINGSTON NV3",
      iface: "M.2",
      capacityGB: 500,
      specs: "Unidad SSD M.2 2280 NVMe PCIe 4.0 x4 de 500 GB, alta velocidad de lectura/escritura secuencial",
      price: 1550,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ssd-m2-1tb-apacer",
      brand: "Apacer",
      model: "M.2 1 TB APACER",
      iface: "M.2",
      capacityGB: 1000,
      specs: "Unidad SSD M.2 2280 NVMe PCIe de 1 TB para sistema operativo, compiladores y proyectos",
      price: 1800,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ssd-m2-1tb-crucial",
      brand: "Crucial",
      model: "M.2 1 TB CRUCIAL",
      iface: "M.2",
      capacityGB: 1000,
      specs: "Unidad SSD M.2 2280 NVMe PCIe Gen4 de 1 TB, NAND 3D Micron de alta durabilidad",
      price: 1950,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ssd-sata-512-dato",
      brand: "DATO",
      model: "SÓLIDO 512 GB DATO 2.5\"",
      iface: "SATA",
      capacityGB: 512,
      specs: "Unidad SSD 2.5\" interfaz SATA III (6 Gb/s) de 512 GB",
      price: 850,
      currency: "Bs",
      estimated: false
    },
    {
      id: "ssd-sata-1tb-adata",
      brand: "ADATA",
      model: "SÓLIDO 1 TB ADATA SATA 2.5\"",
      iface: "SATA",
      capacityGB: 1000,
      specs: "Unidad SSD 2.5\" interfaz SATA III (6 Gb/s) de 1 TB, lectura hasta 520 MB/s",
      price: 1400,
      currency: "Bs",
      estimated: false
    }
  ],

  gpus: [
    {
      id: "gpu-igpu",
      brand: "Integrada",
      model: "Gráficos integrados del procesador (iGPU)",
      isIntegrated: true,
      tdp: 0,
      recommendedPsu: 450,
      specs: "Utiliza el controlador gráfico integrado en el procesador mediante salidas HDMI/DisplayPort de la placa madre (0 Bs adicionales)",
      price: 0,
      currency: "Bs",
      estimated: false
    },
    {
      id: "gpu-gt1030",
      brand: "ASUS",
      model: "ASUS GEFORCE NVIDIA GT 1030 2 GB DDR5",
      isIntegrated: false,
      tdp: 30,
      recommendedPsu: 450,
      specs: "GPU dedicada PCIe 3.0, 2 GB GDDR5 64-bit, salidas HDMI/DVI-D, bajo consumo (30W TDP)",
      price: 950,
      currency: "Bs",
      estimated: false
    },
    {
      id: "gpu-gtx1050",
      brand: "Biostar",
      model: "BIOSTAR GTX 1050 4 GB 128 Bits DDR5",
      isIntegrated: false,
      tdp: 75,
      recommendedPsu: 500,
      specs: "GPU dedicada PCIe 3.0 x16, 4 GB GDDR5 bus 128-bit, HDMI/DP/DVI, consumo 75W",
      price: 1650,
      currency: "Bs",
      estimated: false
    },
    {
      id: "gpu-rtx3050-inno3d",
      brand: "Inno3D",
      model: "INNO3D GEFORCE RTX 3050 6 GB DDR6",
      isIntegrated: false,
      tdp: 70,
      recommendedPsu: 500,
      specs: "GPU dedicada PCIe 4.0, 6 GB GDDR6, Ray Tracing y DLSS, HDMI 2.1 / DisplayPort 1.4a, TDP 70W",
      price: 260,
      currency: "USD",
      estimated: false
    },
    {
      id: "gpu-rtx3050-asus",
      brand: "ASUS",
      model: "ASUS DUAL GEFORCE RTX 3050 6 GB DDR6",
      isIntegrated: false,
      tdp: 70,
      recommendedPsu: 500,
      specs: "GPU dedicada PCIe 4.0 doble ventilador Axial-tech, 6 GB GDDR6, HDMI 2.1 / DP, TDP 70W",
      price: 265,
      currency: "USD",
      estimated: false
    },
    {
      id: "gpu-rtx5060-asus",
      brand: "ASUS",
      model: "ASUS DUAL RTX 5060 8 GB GDDR7",
      isIntegrated: false,
      tdp: 145,
      recommendedPsu: 650,
      specs: "GPU arquitectura Blackwell PCIe 5.0/4.0, 8 GB GDDR7, DLSS 4, doble ventilador, HDMI 2.1b / DP 2.1b",
      price: 460,
      currency: "USD",
      estimated: false
    },
    {
      id: "gpu-rtx5070-msi",
      brand: "MSI",
      model: "MSI VENTUS RTX 5070 12 GB",
      isIntegrated: false,
      tdp: 250,
      recommendedPsu: 750,
      specs: "GPU gama alta 12 GB GDDR7, arquitectura Blackwell, triple/doble ventilación Ventus, TDP 250W",
      price: 840,
      currency: "USD",
      estimated: false
    }
  ],

  psus: [
    {
      id: "psu-seasonic-500",
      brand: "Seasonic",
      model: "FUENTE REAL SEASONIC 500 W GOLD",
      watts: 500,
      efficiency: "80 Plus Gold",
      specs: "500W reales, certificación 80 Plus Gold, conector ATX 24-pin, EPS 4+4 pin, PCIe 6+2 pin, protecciones OVP/UVP/OPP/SCP",
      price: 750,
      currency: "Bs",
      estimated: false
    },
    {
      id: "psu-azza-650",
      brand: "AZZA",
      model: "FUENTE REAL AZZA 650 W BRONZE",
      watts: 650,
      efficiency: "80 Plus Bronze",
      specs: "650W reales, certificación 80 Plus Bronze, ventilador silencioso 120 mm, conectores ATX 24-pin, EPS 8-pin, 2x PCIe 6+2 pin",
      price: 50,
      currency: "USD",
      estimated: false
    },
    {
      id: "psu-deepcool-650",
      brand: "DeepCool",
      model: "FUENTE DEEP COOL 650W BRONZE",
      watts: 650,
      efficiency: "80 Plus Bronze",
      specs: "650W reales, certificación 80 Plus Bronze, PFC activo, ventilador 120 mm, protecciones eléctricas completas",
      price: 675,
      currency: "Bs",
      estimated: false
    },
    {
      id: "psu-azza-750",
      brand: "AZZA",
      model: "FUENTE REAL AZZA 750 W BRONZE",
      watts: 750,
      efficiency: "80 Plus Bronze",
      specs: "750W reales, certificación 80 Plus Bronze, apta para GPUs dedicadas de media/alta gama, cables ATX/EPS/PCIe",
      price: 65,
      currency: "USD",
      estimated: false
    },
    {
      id: "psu-gamdias-750-gold",
      brand: "Gamdias",
      model: "FUENTE GAMDIAS HELIOS 750W GOLD",
      watts: 750,
      efficiency: "80 Plus Gold",
      specs: "750W reales, certificación 80 Plus Gold (alta eficiencia), ventilador inteligente 120 mm, PFC activo",
      price: 80,
      currency: "USD",
      estimated: false
    },
    {
      id: "psu-azza-850-gold",
      brand: "AZZA",
      model: "FUENTE REAL AZZA 850 W GOLD",
      watts: 850,
      efficiency: "80 Plus Gold",
      specs: "850W reales, certificación 80 Plus Gold, soporte ATX 3.x / PCIe de alto consumo y expansión futura",
      price: 110,
      currency: "USD",
      estimated: false
    }
  ],

  cases: [
    {
      id: "case-antec-vx100m",
      brand: "Antec",
      model: "CASE SUELTO ANTEC VX100M + Cooler Stock CPU",
      supportsATX: false,
      specs: "Gabinete Micro-ATX compacto con panel lateral acrílico/vidrio, flujo frontal ventilado, incluye soporte para disipador CPU",
      price: 500,
      currency: "Bs",
      estimated: false
    },
    {
      id: "case-gamdias-gc10m",
      brand: "Gamdias",
      model: "CASE GAMDIAS RGB GC10M NEGRO + Ventiladores RGB",
      supportsATX: false,
      specs: "Gabinete Micro-ATX con panel de vidrio templado, ventiladores RGB preinstalados, flujo de aire optimizado y puertos USB 3.0",
      price: 650,
      currency: "Bs",
      estimated: false
    },
    {
      id: "case-deepcool-cc550",
      brand: "DeepCool",
      model: "CASE DEEP COOL CC550 (Mid-Tower ATX)",
      supportsATX: true,
      specs: "Gabinete Mid-Tower compatible ATX / Micro-ATX, panel frontal de alto flujo de aire, vidrio templado, ventiladores incluidos",
      price: 650,
      currency: "Bs",
      estimated: false
    },
    {
      id: "case-deepcool-cc560",
      brand: "DeepCool",
      model: "CASE DEEP COOL CC560 BLANCO (4 Ventiladores LED)",
      supportsATX: true,
      specs: "Gabinete Mid-Tower ATX/mATX color blanco, 4 ventiladores LED preinstalados, vidrio templado y filtro antipolvo magnético",
      price: 750,
      currency: "Bs",
      estimated: false
    },
    {
      id: "case-deepcool-cg530",
      brand: "DeepCool",
      model: "CASE DEEP COOL CG530 4F (4 Ventiladores ARGB)",
      supportsATX: true,
      specs: "Gabinete ATX/mATX panorámico con 4 ventiladores ARGB PWM preinstalados, excelente flujo térmico para CPU/GPU",
      price: 950,
      currency: "Bs",
      estimated: false
    },
    {
      id: "case-bitfenix-gainova",
      brand: "BitFenix",
      model: "CASE BITFENIX GAINOVA MESH ARGB (4 Fans)",
      supportsATX: true,
      specs: "Gabinete Mid-Tower ATX/mATX malla frontal Mesh con 4 ventiladores ARGB incluidos y amplio espacio de gestión de cables",
      price: 1100,
      currency: "Bs",
      estimated: false
    }
  ],

  monitors: [
    {
      id: "mon-asus-22",
      brand: "ASUS",
      model: "ASUS 22\" FHD + Kit Teclado y Mouse USB",
      monitorOnlyName: "ASUS 22\" Full HD (1920x1080)",
      peripheralsNote: "Kit Teclado y Mouse USB estándar (estimado 120 Bs incluido en detalle)",
      monitorPrice: 85,
      monitorCurrency: "USD",
      peripheralsBs: 120,
      specs: "Monitor ASUS 22\" Full HD 1920x1080 HDMI/VGA + Kit teclado español y mouse óptico USB",
      price: 85,
      currency: "USD",
      estimated: false
    },
    {
      id: "mon-aon-24",
      brand: "AON",
      model: "MONITOR AON 24\" 100Hz OFERTA + Kit Teclado y Mouse USB",
      monitorOnlyName: "Monitor AON 24\" FHD 100Hz",
      peripheralsNote: "Kit Teclado y Mouse USB estándar (estimado 120 Bs)",
      monitorPrice: 980,
      monitorCurrency: "Bs",
      peripheralsBs: 120,
      specs: "Monitor AON 24\" Full HD (1920x1080) tasa 100Hz, entrada HDMI + Kit teclado y mouse óptico USB",
      price: 980,
      currency: "Bs",
      estimated: false
    },
    {
      id: "mon-teros-24",
      brand: "Teros",
      model: "TEROS 24\" IPS 120Hz + Kit Teclado y Mouse USB",
      monitorOnlyName: "Monitor Teros 24\" IPS FHD 120Hz",
      peripheralsNote: "Kit Teclado y Mouse USB estándar (estimado 120 Bs)",
      monitorPrice: 1160,
      monitorCurrency: "Bs",
      peripheralsBs: 120,
      specs: "Monitor Teros 24\" panel IPS Full HD 120Hz HDMI/DP + Kit teclado y mouse óptico USB",
      price: 1160,
      currency: "Bs",
      estimated: false
    },
    {
      id: "mon-acer-24",
      brand: "Acer",
      model: "ACER 23.8\" 120Hz IPS FHD + Kit Teclado y Mouse USB",
      monitorOnlyName: "Monitor Acer 23.8\" IPS FHD 120Hz",
      peripheralsNote: "Kit Teclado y Mouse USB estándar (estimado 120 Bs)",
      monitorPrice: 1250,
      monitorCurrency: "Bs",
      peripheralsBs: 120,
      specs: "Monitor Acer 23.8\" panel IPS Full HD 120Hz antirreflejo + Kit teclado y mouse óptico USB",
      price: 1250,
      currency: "Bs",
      estimated: false
    },
    {
      id: "mon-xiaomi-24",
      brand: "Xiaomi",
      model: "XIAOMI 24\" 100Hz FHD + Kit Teclado y Mouse USB",
      monitorOnlyName: "Monitor Xiaomi 24\" FHD 100Hz",
      peripheralsNote: "Kit Teclado y Mouse USB estándar (estimado 120 Bs)",
      monitorPrice: 1400,
      monitorCurrency: "Bs",
      peripheralsBs: 120,
      specs: "Monitor Xiaomi A24i 24\" IPS Full HD 100Hz, bordes ultradelgados, HDMI/DP + Kit teclado y mouse USB",
      price: 1400,
      currency: "Bs",
      estimated: false
    },
    {
      id: "mon-samsung-24-odyssey",
      brand: "Samsung",
      model: "SAMSUNG 24\" ODYSSEY G3 180Hz + Kit Teclado y Mouse USB",
      monitorOnlyName: "Monitor Samsung 24\" Odyssey G3 180Hz",
      peripheralsNote: "Kit Teclado y Mouse USB estándar (estimado 120 Bs)",
      monitorPrice: 135,
      monitorCurrency: "USD",
      peripheralsBs: 120,
      specs: "Monitor Samsung Odyssey G3 24\" FHD 180Hz 1ms DisplayPort/HDMI + Kit teclado y mouse USB",
      price: 135,
      currency: "USD",
      estimated: false
    }
  ],

  stabilizers: [
    {
      id: "stab-jbi-1300",
      brand: "JBI",
      model: "ESTABILIZADOR JBI 1300VA",
      va: 1300,
      specs: "Regulador automático de voltaje (AVR) de 1300 VA (~650W útiles), 220V, protección contra sobrecarga y variaciones de red",
      price: 220,
      currency: "Bs",
      estimated: false
    },
    {
      id: "stab-forza-1000",
      brand: "Forza",
      model: "ESTABILIZADOR FORZA 1000 VA",
      va: 1000,
      specs: "Estabilizador AVR Forza 1000 VA (500W), 4-8 tomas NEMA 5-15R, regulación automática 220V",
      price: 14,
      currency: "USD",
      estimated: false
    },
    {
      id: "stab-forza-1200",
      brand: "Forza",
      model: "ESTABILIZADOR FORZA 1200 VA",
      va: 1200,
      specs: "Estabilizador AVR Forza 1200 VA (600W), regulación de tensión 220V y protección contra picos eléctricos",
      price: 20,
      currency: "USD",
      estimated: false
    },
    {
      id: "stab-forza-3200",
      brand: "Forza",
      model: "ESTABILIZADOR FORZA 3200 VA",
      va: 3200,
      specs: "Estabilizador AVR Forza de alta capacidad 3200 VA (1600W), ideal para estaciones de trabajo con GPU dedicada e impresora",
      price: 35,
      currency: "USD",
      estimated: false
    }
  ],

  surgeProtectors: [
    {
      id: "surge-6tomas-est",
      brand: "Genérico Certificado",
      model: "Cortapicos / Regleta supresora de picos 6 tomas con interruptor térmico",
      specs: "Regleta multitoma con supresor de picos MOV, interruptor general con breaker térmico de 10A-15A y cable con toma a tierra (Costo estimado referencial)",
      price: 65,
      currency: "Bs",
      estimated: true
    },
    {
      id: "surge-forza-est",
      brand: "Forza",
      model: "Cortapicos Forza FSP-610B supresor de picos 6 tomas (900 Joules)",
      specs: "Supresor de sobretensiones 900 Joules, 6 salidas NEMA con protección coaxial/breaker de seguridad 220V (Costo estimado referencial)",
      price: 85,
      currency: "Bs",
      estimated: true
    }
  ]
};

window.UBI_PRESETS = {
  academico: {
    name: "Perfil Académico / Desarrollo (Ryzen AM4)",
    description: "Equilibrado para programación, virtualización básica y ofimática UBI",
    motherboard: "mb-a520m-a-pro",
    cpu: "cpu-r5-5600gt",
    ram: "ram-ddr4-16gb-3200",
    storage: "ssd-m2-512-lexar",
    gpu: "gpu-igpu",
    psu: "psu-deepcool-650",
    caseItem: "case-gamdias-gc10m",
    monitor: "mon-teros-24",
    stabilizer: "stab-forza-1200",
    surge: "surge-6tomas-est"
  },
  workstation: {
    name: "Workstation Ingeniería / IA (Intel Core i5 + RTX)",
    description: "Estación de alto rendimiento para desarrollo, bases de datos y gráficos 3D",
    motherboard: "mb-pro-b760m-p-ddr4",
    cpu: "cpu-i5-14400",
    ram: "ram-ddr4-16gb-rgb",
    storage: "ssd-m2-1tb-crucial",
    gpu: "gpu-rtx3050-asus",
    psu: "psu-azza-750",
    caseItem: "case-deepcool-cc560",
    monitor: "mon-acer-24",
    stabilizer: "stab-forza-1200",
    surge: "surge-forza-est"
  },
  am5_moderno: {
    name: "Estación Moderna DDR5 (Ryzen AM5 + RTX 5060)",
    description: "Arquitectura DDR5 PCIe 4.0/5.0 de última generación",
    motherboard: "mb-prime-b650m-a",
    cpu: "cpu-r5-8600g",
    ram: "ram-ddr5-16gb-cd",
    storage: "ssd-m2-1tb-crucial",
    gpu: "gpu-rtx5060-asus",
    psu: "psu-gamdias-750-gold",
    caseItem: "case-deepcool-cg530",
    monitor: "mon-samsung-24-odyssey",
    stabilizer: "stab-forza-3200",
    surge: "surge-forza-est"
  }
};

window.toBs = function (amount, currency) {
  const num = Number(amount) || 0;
  if (currency === "USD" || currency === "$") {
    return Number((num * window.UBI_META.tipoCambio).toFixed(2));
  }
  return Number(num.toFixed(2));
};

window.formatMoneyOrig = function (amount, currency) {
  const num = Number(amount) || 0;
  if (currency === "USD" || currency === "$") {
    return `$ ${num.toFixed(2)}`;
  }
  return `${num.toFixed(2)} Bs`;
};

window.validateBuild = function (sel) {
  const issues = [];
  const warnings = [];
  const mb = sel.motherboard;
  const cpu = sel.cpu;
  const ram = sel.ram;
  const storage = sel.storage;
  const gpu = sel.gpu;
  const psu = sel.psu;
  const caseItem = sel.caseItem;
  const stabilizer = sel.stabilizer;

  // 1. Socket & platform match
  if (mb.socket !== cpu.socket) {
    issues.push(`Incompatibilidad de Socket: La placa madre (${mb.socket}) no es compatible con el procesador ${cpu.model} (${cpu.socket}).`);
  }

  // 2. RAM DDR generation match
  if (mb.ramType !== ram.ramType) {
    issues.push(`Incompatibilidad de Memoria RAM: La placa madre requiere módulos ${mb.ramType}, pero seleccionaste ${ram.ramType}.`);
  }

  // 3. Graphics output check (no iGPU + no discrete GPU)
  if (!cpu.hasIGPU && gpu.isIntegrated) {
    issues.push(`Sin salida de video: El procesador ${cpu.model} no cuenta con gráficos integrados (iGPU) y no seleccionaste tarjeta gráfica dedicada.`);
  }

  // 4. Case form factor check
  if (mb.formFactor === "ATX" && !caseItem.supportsATX) {
    issues.push(`Incompatibilidad física de Gabinete: La placa madre es formato ATX y el gabinete ${caseItem.model} solo admite Micro-ATX.`);
  }

  // 5. Storage interface check
  if (storage.iface === "M.2" && mb.m2Slots < 1) {
    issues.push(`La placa madre seleccionada no dispone de ranura M.2.`);
  }

  // 6. Power supply wattage check
  const estimatedWatts = (cpu.tdp || 65) + (gpu.tdp || 0) + 95;
  const minPsu = Math.max(gpu.recommendedPsu || 450, Math.ceil((estimatedWatts * 1.4) / 50) * 50);
  if (psu.watts < minPsu) {
    warnings.push(`Potencia ajustada: El consumo estimado con holgura sugiere al menos ${minPsu}W, pero la fuente es de ${psu.watts}W.`);
  }

  // 7. Stabilizer capacity check
  const stabMaxWatts = stabilizer.va * 0.55; // conservative power factor ~0.55
  if (stabMaxWatts < estimatedWatts + 45) {
    warnings.push(`Capacidad del estabilizador: ${stabilizer.model} (~${Math.round(stabMaxWatts)}W útiles) opera cerca del límite del equipo + monitor (~${estimatedWatts + 45}W).`);
  }

  return {
    compatible: issues.length === 0,
    issues,
    warnings,
    estimatedWatts
  };
};
