// ============================================================
// AXON B2B — Centros de Costos y Gastos (Demo Data)
// Estructura basada en plantilla CeCo real
// Empresa demo: DISTRIBUIDORA INDUSTRIAL DEL BAJÍO, S.A. DE C.V.
// ============================================================

export const companyInfo = {
  name: 'DISTRIBUIDORA INDUSTRIAL DEL BAJÍO, S.A. DE C.V.',
  rfc: 'DIB180523LK9',
  periodo: 'Abril 2025',
  moneda: 'MXN',
};

// ── CAPACIDAD DE GASTO ──────────────────────────────────────
export const capacidadGasto = {
  ingresoTotal: 57701034,
  costoVentas: 52507941,
  costoVentasPct: 0.91,
  gastosFinancieros: 1250000,
  utilidadEsperada: 8655155,
  utilidadPct: 0.15,
  capacidadGastoMes: -3462062,
  capacidadGastoPct: -0.06,
  presupuestoGastosActual: 7912451,
  diferencia: -11374513,
  ingresoTrimestral: 173103102,
};

export const tablaRentabilidad = [
  { rango: 'Hasta $5,000,000', rentabilidadIdeal: 0.05, idealGastos: 0.25 },
  { rango: 'Hasta $10,000,000', rentabilidadIdeal: 0.10, idealGastos: 0.20 },
  { rango: 'De $10mdp a $20mdp', rentabilidadIdeal: 0.15, idealGastos: 0.15 },
  { rango: 'De $20mdp a $100mdp', rentabilidadIdeal: 0.10, idealGastos: 0.15 },
  { rango: 'Más de $100mdp', rentabilidadIdeal: 0.17, idealGastos: 0.13 },
];

// ── CENTROS DE COSTOS ───────────────────────────────────────
export const costCenters = [
  { id: 'dir-general', name: 'Dirección General', headcount: 4, color: '#f4c828' },
  { id: 'comercial', name: 'Comercial / Ventas', headcount: 12, color: '#4ecdc4' },
  { id: 'operaciones', name: 'Operaciones', headcount: 28, color: '#ff6b6b' },
  { id: 'admin-finanzas', name: 'Administración y Finanzas', headcount: 8, color: '#a78bfa' },
  { id: 'rh', name: 'Recursos Humanos', headcount: 3, color: '#f97316' },
  { id: 'ti', name: 'Tecnología / IT', headcount: 5, color: '#06b6d4' },
  { id: 'marketing', name: 'Marketing', headcount: 4, color: '#ec4899' },
  { id: 'logistica', name: 'Logística y Almacén', headcount: 15, color: '#84cc16' },
];

// ── EMPLEADOS POR CENTRO DE COSTO ───────────────────────────
export const empleados = {
  'dir-general': [
    { id: 'E001', nombre: 'Carlos Mendoza Rivera', puesto: 'Director General', sueldoBruto: 185000, aguinaldo: 15417, primaVac: 4625, fondoAhorro: 9250, cuotasIMSS: 12950, sar: 3700, infonavit: 9250, sobreNominas: 5550, seguroGMM: 8500, seguroVida: 2200, telMovil: 3500, arrendAuto: 18000, gastosRep: 12000, hospedaje: 8000 },
    { id: 'E002', nombre: 'Patricia Lozano Herrera', puesto: 'Asistente de Dirección', sueldoBruto: 28000, aguinaldo: 2333, primaVac: 700, fondoAhorro: 1400, cuotasIMSS: 1960, sar: 560, infonavit: 1400, sobreNominas: 840, seguroGMM: 4200, seguroVida: 800, telMovil: 1200, arrendAuto: 0, gastosRep: 2000, hospedaje: 0 },
    { id: 'E003', nombre: 'Roberto Sánchez Luna', puesto: 'Director de Estrategia', sueldoBruto: 120000, aguinaldo: 10000, primaVac: 3000, fondoAhorro: 6000, cuotasIMSS: 8400, sar: 2400, infonavit: 6000, sobreNominas: 3600, seguroGMM: 7500, seguroVida: 1800, telMovil: 2800, arrendAuto: 15000, gastosRep: 8000, hospedaje: 5000 },
    { id: 'E004', nombre: 'Ana María Delgado', puesto: 'Legal Corporativo', sueldoBruto: 75000, aguinaldo: 6250, primaVac: 1875, fondoAhorro: 3750, cuotasIMSS: 5250, sar: 1500, infonavit: 3750, sobreNominas: 2250, seguroGMM: 5800, seguroVida: 1200, telMovil: 1500, arrendAuto: 0, gastosRep: 4000, hospedaje: 3000 },
  ],
  'comercial': [
    { id: 'E005', nombre: 'Fernando Gutiérrez Mora', puesto: 'Director Comercial', sueldoBruto: 130000, aguinaldo: 10833, primaVac: 3250, fondoAhorro: 6500, cuotasIMSS: 9100, sar: 2600, infonavit: 6500, sobreNominas: 3900, seguroGMM: 7500, seguroVida: 1800, telMovil: 2800, arrendAuto: 15000, gastosRep: 10000, hospedaje: 6000 },
    { id: 'E006', nombre: 'Lucía Ramos Torres', puesto: 'KAM Nacional', sueldoBruto: 65000, aguinaldo: 5417, primaVac: 1625, fondoAhorro: 3250, cuotasIMSS: 4550, sar: 1300, infonavit: 3250, sobreNominas: 1950, seguroGMM: 5200, seguroVida: 1000, telMovil: 2000, arrendAuto: 12000, gastosRep: 6000, hospedaje: 4000 },
    { id: 'E007', nombre: 'Diego Vargas Castillo', puesto: 'Ejecutivo de Ventas Sr.', sueldoBruto: 45000, aguinaldo: 3750, primaVac: 1125, fondoAhorro: 2250, cuotasIMSS: 3150, sar: 900, infonavit: 2250, sobreNominas: 1350, seguroGMM: 4200, seguroVida: 800, telMovil: 1500, arrendAuto: 8000, gastosRep: 5000, hospedaje: 3500 },
    { id: 'E008', nombre: 'Mariana López Fuentes', puesto: 'Ejecutivo de Ventas Sr.', sueldoBruto: 45000, aguinaldo: 3750, primaVac: 1125, fondoAhorro: 2250, cuotasIMSS: 3150, sar: 900, infonavit: 2250, sobreNominas: 1350, seguroGMM: 4200, seguroVida: 800, telMovil: 1500, arrendAuto: 8000, gastosRep: 5000, hospedaje: 3500 },
    { id: 'E009', nombre: 'Jorge Medina Ríos', puesto: 'Ejecutivo de Ventas Jr.', sueldoBruto: 25000, aguinaldo: 2083, primaVac: 625, fondoAhorro: 1250, cuotasIMSS: 1750, sar: 500, infonavit: 1250, sobreNominas: 750, seguroGMM: 3800, seguroVida: 600, telMovil: 1200, arrendAuto: 0, gastosRep: 3000, hospedaje: 2000 },
    { id: 'E010', nombre: 'Sofía Navarro Cruz', puesto: 'Ejecutivo de Ventas Jr.', sueldoBruto: 25000, aguinaldo: 2083, primaVac: 625, fondoAhorro: 1250, cuotasIMSS: 1750, sar: 500, infonavit: 1250, sobreNominas: 750, seguroGMM: 3800, seguroVida: 600, telMovil: 1200, arrendAuto: 0, gastosRep: 3000, hospedaje: 2000 },
    { id: 'E011', nombre: 'Andrés Peña Solís', puesto: 'Preventa Técnica', sueldoBruto: 38000, aguinaldo: 3167, primaVac: 950, fondoAhorro: 1900, cuotasIMSS: 2660, sar: 760, infonavit: 1900, sobreNominas: 1140, seguroGMM: 4200, seguroVida: 700, telMovil: 1500, arrendAuto: 0, gastosRep: 2500, hospedaje: 2000 },
    { id: 'E012', nombre: 'Valeria Ortiz Ruiz', puesto: 'Coordinadora Comercial', sueldoBruto: 32000, aguinaldo: 2667, primaVac: 800, fondoAhorro: 1600, cuotasIMSS: 2240, sar: 640, infonavit: 1600, sobreNominas: 960, seguroGMM: 4200, seguroVida: 600, telMovil: 1200, arrendAuto: 0, gastosRep: 2000, hospedaje: 1000 },
    { id: 'E013', nombre: 'Raúl Domínguez', puesto: 'Ejecutivo de Ventas', sueldoBruto: 28000, aguinaldo: 2333, primaVac: 700, fondoAhorro: 1400, cuotasIMSS: 1960, sar: 560, infonavit: 1400, sobreNominas: 840, seguroGMM: 3800, seguroVida: 600, telMovil: 1200, arrendAuto: 0, gastosRep: 2500, hospedaje: 1500 },
    { id: 'E014', nombre: 'Claudia Vega Paredes', puesto: 'Inside Sales', sueldoBruto: 22000, aguinaldo: 1833, primaVac: 550, fondoAhorro: 1100, cuotasIMSS: 1540, sar: 440, infonavit: 1100, sobreNominas: 660, seguroGMM: 3500, seguroVida: 500, telMovil: 1000, arrendAuto: 0, gastosRep: 1500, hospedaje: 0 },
    { id: 'E015', nombre: 'Héctor Ibarra Montes', puesto: 'Inside Sales', sueldoBruto: 22000, aguinaldo: 1833, primaVac: 550, fondoAhorro: 1100, cuotasIMSS: 1540, sar: 440, infonavit: 1100, sobreNominas: 660, seguroGMM: 3500, seguroVida: 500, telMovil: 1000, arrendAuto: 0, gastosRep: 1500, hospedaje: 0 },
    { id: 'E016', nombre: 'Gabriela Reyes Acosta', puesto: 'Asistente Comercial', sueldoBruto: 18000, aguinaldo: 1500, primaVac: 450, fondoAhorro: 900, cuotasIMSS: 1260, sar: 360, infonavit: 900, sobreNominas: 540, seguroGMM: 3200, seguroVida: 400, telMovil: 800, arrendAuto: 0, gastosRep: 1000, hospedaje: 0 },
  ],
  'operaciones': [
    { id: 'E017', nombre: 'Miguel Ángel Torres', puesto: 'Director de Operaciones', sueldoBruto: 110000, aguinaldo: 9167, primaVac: 2750, fondoAhorro: 5500, cuotasIMSS: 7700, sar: 2200, infonavit: 5500, sobreNominas: 3300, seguroGMM: 7500, seguroVida: 1800, telMovil: 2500, arrendAuto: 14000, gastosRep: 6000, hospedaje: 4000 },
    { id: 'E018', nombre: 'Alejandra Flores Díaz', puesto: 'Gerente de Producción', sueldoBruto: 65000, aguinaldo: 5417, primaVac: 1625, fondoAhorro: 3250, cuotasIMSS: 4550, sar: 1300, infonavit: 3250, sobreNominas: 1950, seguroGMM: 5200, seguroVida: 1000, telMovil: 1800, arrendAuto: 0, gastosRep: 3000, hospedaje: 2000 },
    { id: 'E019', nombre: 'Supervisor Producción x8', puesto: 'Supervisores (8)', sueldoBruto: 240000, aguinaldo: 20000, primaVac: 6000, fondoAhorro: 12000, cuotasIMSS: 16800, sar: 4800, infonavit: 12000, sobreNominas: 7200, seguroGMM: 28000, seguroVida: 4800, telMovil: 6400, arrendAuto: 0, gastosRep: 4000, hospedaje: 0 },
    { id: 'E020', nombre: 'Operadores Planta x18', puesto: 'Operadores (18)', sueldoBruto: 306000, aguinaldo: 25500, primaVac: 7650, fondoAhorro: 15300, cuotasIMSS: 21420, sar: 6120, infonavit: 15300, sobreNominas: 9180, seguroGMM: 0, seguroVida: 0, telMovil: 0, arrendAuto: 0, gastosRep: 0, hospedaje: 0 },
  ],
  'admin-finanzas': [
    { id: 'E021', nombre: 'Laura Hernández Vidal', puesto: 'CFO', sueldoBruto: 120000, aguinaldo: 10000, primaVac: 3000, fondoAhorro: 6000, cuotasIMSS: 8400, sar: 2400, infonavit: 6000, sobreNominas: 3600, seguroGMM: 7500, seguroVida: 1800, telMovil: 2800, arrendAuto: 15000, gastosRep: 6000, hospedaje: 3000 },
    { id: 'E022', nombre: 'Ricardo Castro Gómez', puesto: 'Contador General', sueldoBruto: 55000, aguinaldo: 4583, primaVac: 1375, fondoAhorro: 2750, cuotasIMSS: 3850, sar: 1100, infonavit: 2750, sobreNominas: 1650, seguroGMM: 4800, seguroVida: 900, telMovil: 1500, arrendAuto: 0, gastosRep: 2000, hospedaje: 1000 },
    { id: 'E023', nombre: 'Equipo Contable x4', puesto: 'Aux. Contables (4)', sueldoBruto: 80000, aguinaldo: 6667, primaVac: 2000, fondoAhorro: 4000, cuotasIMSS: 5600, sar: 1600, infonavit: 4000, sobreNominas: 2400, seguroGMM: 14000, seguroVida: 2000, telMovil: 3200, arrendAuto: 0, gastosRep: 0, hospedaje: 0 },
    { id: 'E024', nombre: 'Tesorería x2', puesto: 'Tesorería (2)', sueldoBruto: 50000, aguinaldo: 4167, primaVac: 1250, fondoAhorro: 2500, cuotasIMSS: 3500, sar: 1000, infonavit: 2500, sobreNominas: 1500, seguroGMM: 7000, seguroVida: 1000, telMovil: 1600, arrendAuto: 0, gastosRep: 0, hospedaje: 0 },
  ],
  'rh': [
    { id: 'E025', nombre: 'Monserrat Aguilar Paz', puesto: 'Gerente de RH', sueldoBruto: 55000, aguinaldo: 4583, primaVac: 1375, fondoAhorro: 2750, cuotasIMSS: 3850, sar: 1100, infonavit: 2750, sobreNominas: 1650, seguroGMM: 5200, seguroVida: 900, telMovil: 1500, arrendAuto: 0, gastosRep: 3000, hospedaje: 1500 },
    { id: 'E026', nombre: 'Equipo RH x2', puesto: 'Analistas RH (2)', sueldoBruto: 40000, aguinaldo: 3333, primaVac: 1000, fondoAhorro: 2000, cuotasIMSS: 2800, sar: 800, infonavit: 2000, sobreNominas: 1200, seguroGMM: 7000, seguroVida: 1000, telMovil: 1600, arrendAuto: 0, gastosRep: 1000, hospedaje: 0 },
  ],
  'ti': [
    { id: 'E027', nombre: 'Emmanuel Cruz Salazar', puesto: 'CTO / Gerente TI', sueldoBruto: 85000, aguinaldo: 7083, primaVac: 2125, fondoAhorro: 4250, cuotasIMSS: 5950, sar: 1700, infonavit: 4250, sobreNominas: 2550, seguroGMM: 6500, seguroVida: 1400, telMovil: 2200, arrendAuto: 0, gastosRep: 3000, hospedaje: 2000 },
    { id: 'E028', nombre: 'Equipo TI x4', puesto: 'Analistas / Soporte (4)', sueldoBruto: 120000, aguinaldo: 10000, primaVac: 3000, fondoAhorro: 6000, cuotasIMSS: 8400, sar: 2400, infonavit: 6000, sobreNominas: 3600, seguroGMM: 16000, seguroVida: 2400, telMovil: 4000, arrendAuto: 0, gastosRep: 0, hospedaje: 0 },
  ],
  'marketing': [
    { id: 'E029', nombre: 'Isabella Romero Campos', puesto: 'CMO / Directora Mkt', sueldoBruto: 85000, aguinaldo: 7083, primaVac: 2125, fondoAhorro: 4250, cuotasIMSS: 5950, sar: 1700, infonavit: 4250, sobreNominas: 2550, seguroGMM: 6500, seguroVida: 1400, telMovil: 2200, arrendAuto: 10000, gastosRep: 5000, hospedaje: 3000 },
    { id: 'E030', nombre: 'Equipo Mkt x3', puesto: 'Diseño + Community (3)', sueldoBruto: 66000, aguinaldo: 5500, primaVac: 1650, fondoAhorro: 3300, cuotasIMSS: 4620, sar: 1320, infonavit: 3300, sobreNominas: 1980, seguroGMM: 10500, seguroVida: 1500, telMovil: 2400, arrendAuto: 0, gastosRep: 2000, hospedaje: 0 },
  ],
  'logistica': [
    { id: 'E031', nombre: 'Arturo Mejía Solano', puesto: 'Gerente Logística', sueldoBruto: 58000, aguinaldo: 4833, primaVac: 1450, fondoAhorro: 2900, cuotasIMSS: 4060, sar: 1160, infonavit: 2900, sobreNominas: 1740, seguroGMM: 5200, seguroVida: 1000, telMovil: 1800, arrendAuto: 0, gastosRep: 3000, hospedaje: 2000 },
    { id: 'E032', nombre: 'Coord. Almacén x2', puesto: 'Coordinadores (2)', sueldoBruto: 48000, aguinaldo: 4000, primaVac: 1200, fondoAhorro: 2400, cuotasIMSS: 3360, sar: 960, infonavit: 2400, sobreNominas: 1440, seguroGMM: 7000, seguroVida: 1000, telMovil: 1600, arrendAuto: 0, gastosRep: 1000, hospedaje: 0 },
    { id: 'E033', nombre: 'Almacenistas x12', puesto: 'Almacenistas (12)', sueldoBruto: 168000, aguinaldo: 14000, primaVac: 4200, fondoAhorro: 8400, cuotasIMSS: 11760, sar: 3360, infonavit: 8400, sobreNominas: 5040, seguroGMM: 0, seguroVida: 0, telMovil: 0, arrendAuto: 0, gastosRep: 0, hospedaje: 0 },
  ],
};

// ── GASTOS POR CATEGORÍA POR CENTRO DE COSTO ────────────────
export const gastosPorCategoria = {
  'dir-general': {
    rrhh: { becarios: 0, capacitacion: 15000, honorariosPF: 45000, honorariosAsesores: 85000, asesoriaExterna: 30000, auditorias: 25000, eventosIntegracion: 20000, otros: 5000 },
    admin: { licenciasDoc: 8000, mensajeria: 3500, papeleria: 2000, cafeteria: 4000, otros: 3000 },
    ventas: { asesoria: 0, pasajes: 5000, cuotasSuscripciones: 12000, accionesVentas: 0, otros: 2000 },
    operacion: { telefoniaFija: 2800, mueblesEnseres: 1500, gas: 0, luzFuerza: 4200, agua: 800, limpieza: 3500, vigilancia: 4200, rentaOficinas: 35000, rentaBodegas: 0, rentaMaquinaria: 0, manttoEdificio: 2500, otros: 1000 },
    depreciacion: { construcciones: 8500, maqEquipo: 0, eqComputo: 4200, mueblesEnseres: 2100, eqTransporte: 12000, eqComunicacion: 1800, amortSoftware: 3500, amortFianzas: 500, amortSeguros: 2800, amortRtaMaq: 0, amortEqComp: 1200, otros: 0 },
    ti: { consumibles: 2500, licenciasSoftware: 18000, internet: 4500, rentaEqComputo: 8000, manttoEquipo: 3000, otros: 1500 },
    contableFiscal: { impuestos: 12000, reservaIncobrables: 0, reservaObsoletos: 0, noDeducibles: 3500, multasRecargos: 0, actualizacion: 1200, otros: 500 },
    otrosGastos: { otros: 5000 },
  },
  'comercial': {
    rrhh: { becarios: 8000, capacitacion: 25000, honorariosPF: 0, honorariosAsesores: 35000, asesoriaExterna: 0, auditorias: 0, eventosIntegracion: 15000, otros: 3000 },
    admin: { licenciasDoc: 2000, mensajeria: 8500, papeleria: 3500, cafeteria: 6000, otros: 2000 },
    ventas: { asesoria: 25000, pasajes: 18000, cuotasSuscripciones: 35000, accionesVentas: 120000, otros: 8000 },
    operacion: { telefoniaFija: 4800, mueblesEnseres: 2000, gas: 0, luzFuerza: 7200, agua: 1400, limpieza: 6000, vigilancia: 7200, rentaOficinas: 60000, rentaBodegas: 0, rentaMaquinaria: 0, manttoEdificio: 4300, otros: 1800 },
    depreciacion: { construcciones: 14500, maqEquipo: 0, eqComputo: 7200, mueblesEnseres: 3600, eqTransporte: 35000, eqComunicacion: 3100, amortSoftware: 6000, amortFianzas: 860, amortSeguros: 4800, amortRtaMaq: 0, amortEqComp: 2060, otros: 0 },
    ti: { consumibles: 4000, licenciasSoftware: 28000, internet: 7700, rentaEqComputo: 14000, manttoEquipo: 5100, otros: 2500 },
    contableFiscal: { impuestos: 0, reservaIncobrables: 45000, reservaObsoletos: 0, noDeducibles: 5000, multasRecargos: 0, actualizacion: 0, otros: 0 },
    otrosGastos: { otros: 8000 },
  },
  'operaciones': {
    rrhh: { becarios: 12000, capacitacion: 35000, honorariosPF: 20000, honorariosAsesores: 15000, asesoriaExterna: 10000, auditorias: 18000, eventosIntegracion: 25000, otros: 5000 },
    admin: { licenciasDoc: 5000, mensajeria: 2000, papeleria: 4500, cafeteria: 12000, otros: 3500 },
    ventas: { asesoria: 0, pasajes: 2000, cuotasSuscripciones: 8000, accionesVentas: 0, otros: 1000 },
    operacion: { telefoniaFija: 11200, mueblesEnseres: 8000, gas: 45000, luzFuerza: 85000, agua: 12000, limpieza: 18000, vigilancia: 22000, rentaOficinas: 0, rentaBodegas: 95000, rentaMaquinaria: 65000, manttoEdificio: 18000, otros: 5000 },
    depreciacion: { construcciones: 45000, maqEquipo: 120000, eqComputo: 8000, mueblesEnseres: 5000, eqTransporte: 28000, eqComunicacion: 3500, amortSoftware: 12000, amortFianzas: 2000, amortSeguros: 8500, amortRtaMaq: 35000, amortEqComp: 4000, otros: 3000 },
    ti: { consumibles: 6000, licenciasSoftware: 15000, internet: 8000, rentaEqComputo: 5000, manttoEquipo: 12000, otros: 4000 },
    contableFiscal: { impuestos: 25000, reservaIncobrables: 0, reservaObsoletos: 85000, noDeducibles: 8000, multasRecargos: 2500, actualizacion: 3000, otros: 1500 },
    otrosGastos: { otros: 15000 },
  },
  'admin-finanzas': {
    rrhh: { becarios: 5000, capacitacion: 18000, honorariosPF: 65000, honorariosAsesores: 95000, asesoriaExterna: 45000, auditorias: 55000, eventosIntegracion: 12000, otros: 3000 },
    admin: { licenciasDoc: 15000, mensajeria: 5000, papeleria: 3000, cafeteria: 4000, otros: 2500 },
    ventas: { asesoria: 0, pasajes: 3000, cuotasSuscripciones: 15000, accionesVentas: 0, otros: 1000 },
    operacion: { telefoniaFija: 3200, mueblesEnseres: 1500, gas: 0, luzFuerza: 4800, agua: 900, limpieza: 4000, vigilancia: 4800, rentaOficinas: 40000, rentaBodegas: 0, rentaMaquinaria: 0, manttoEdificio: 2800, otros: 1200 },
    depreciacion: { construcciones: 9500, maqEquipo: 0, eqComputo: 6000, mueblesEnseres: 2800, eqTransporte: 15000, eqComunicacion: 2000, amortSoftware: 8000, amortFianzas: 1200, amortSeguros: 4500, amortRtaMaq: 0, amortEqComp: 2000, otros: 0 },
    ti: { consumibles: 3000, licenciasSoftware: 22000, internet: 5200, rentaEqComputo: 10000, manttoEquipo: 4000, otros: 2000 },
    contableFiscal: { impuestos: 35000, reservaIncobrables: 25000, reservaObsoletos: 0, noDeducibles: 12000, multasRecargos: 5000, actualizacion: 8000, otros: 3000 },
    otrosGastos: { otros: 6000 },
  },
  'rh': {
    rrhh: { becarios: 3000, capacitacion: 12000, honorariosPF: 8000, honorariosAsesores: 15000, asesoriaExterna: 5000, auditorias: 0, eventosIntegracion: 35000, otros: 8000 },
    admin: { licenciasDoc: 2000, mensajeria: 1500, papeleria: 1000, cafeteria: 2000, otros: 1000 },
    ventas: { asesoria: 0, pasajes: 1000, cuotasSuscripciones: 5000, accionesVentas: 0, otros: 500 },
    operacion: { telefoniaFija: 1200, mueblesEnseres: 500, gas: 0, luzFuerza: 1800, agua: 350, limpieza: 1500, vigilancia: 1800, rentaOficinas: 15000, rentaBodegas: 0, rentaMaquinaria: 0, manttoEdificio: 1000, otros: 500 },
    depreciacion: { construcciones: 3500, maqEquipo: 0, eqComputo: 2500, mueblesEnseres: 1000, eqTransporte: 0, eqComunicacion: 800, amortSoftware: 2000, amortFianzas: 300, amortSeguros: 1500, amortRtaMaq: 0, amortEqComp: 800, otros: 0 },
    ti: { consumibles: 1000, licenciasSoftware: 8000, internet: 2000, rentaEqComputo: 3000, manttoEquipo: 1500, otros: 500 },
    contableFiscal: { impuestos: 0, reservaIncobrables: 0, reservaObsoletos: 0, noDeducibles: 1000, multasRecargos: 0, actualizacion: 500, otros: 0 },
    otrosGastos: { otros: 2000 },
  },
  'ti': {
    rrhh: { becarios: 6000, capacitacion: 25000, honorariosPF: 12000, honorariosAsesores: 18000, asesoriaExterna: 8000, auditorias: 0, eventosIntegracion: 8000, otros: 2000 },
    admin: { licenciasDoc: 3000, mensajeria: 1000, papeleria: 800, cafeteria: 2500, otros: 1000 },
    ventas: { asesoria: 0, pasajes: 2000, cuotasSuscripciones: 25000, accionesVentas: 0, otros: 1000 },
    operacion: { telefoniaFija: 2000, mueblesEnseres: 3000, gas: 0, luzFuerza: 8000, agua: 500, limpieza: 2500, vigilancia: 3000, rentaOficinas: 25000, rentaBodegas: 0, rentaMaquinaria: 0, manttoEdificio: 1500, otros: 800 },
    depreciacion: { construcciones: 5800, maqEquipo: 0, eqComputo: 18000, mueblesEnseres: 1500, eqTransporte: 0, eqComunicacion: 8000, amortSoftware: 25000, amortFianzas: 400, amortSeguros: 2000, amortRtaMaq: 0, amortEqComp: 5000, otros: 0 },
    ti: { consumibles: 8000, licenciasSoftware: 65000, internet: 15000, rentaEqComputo: 22000, manttoEquipo: 18000, otros: 5000 },
    contableFiscal: { impuestos: 0, reservaIncobrables: 0, reservaObsoletos: 0, noDeducibles: 2000, multasRecargos: 0, actualizacion: 800, otros: 0 },
    otrosGastos: { otros: 3000 },
  },
  'marketing': {
    rrhh: { becarios: 5000, capacitacion: 15000, honorariosPF: 35000, honorariosAsesores: 25000, asesoriaExterna: 12000, auditorias: 0, eventosIntegracion: 10000, otros: 3000 },
    admin: { licenciasDoc: 2000, mensajeria: 2500, papeleria: 1500, cafeteria: 2000, otros: 1000 },
    ventas: { asesoria: 15000, pasajes: 5000, cuotasSuscripciones: 18000, accionesVentas: 85000, otros: 5000 },
    operacion: { telefoniaFija: 1600, mueblesEnseres: 1000, gas: 0, luzFuerza: 2400, agua: 450, limpieza: 2000, vigilancia: 2400, rentaOficinas: 20000, rentaBodegas: 0, rentaMaquinaria: 0, manttoEdificio: 1300, otros: 600 },
    depreciacion: { construcciones: 4700, maqEquipo: 0, eqComputo: 5000, mueblesEnseres: 1200, eqTransporte: 8000, eqComunicacion: 1500, amortSoftware: 4000, amortFianzas: 350, amortSeguros: 2000, amortRtaMaq: 0, amortEqComp: 1500, otros: 0 },
    ti: { consumibles: 2000, licenciasSoftware: 15000, internet: 3500, rentaEqComputo: 6000, manttoEquipo: 2500, otros: 1000 },
    contableFiscal: { impuestos: 0, reservaIncobrables: 0, reservaObsoletos: 0, noDeducibles: 2000, multasRecargos: 0, actualizacion: 500, otros: 0 },
    otrosGastos: { otros: 4000 },
  },
  'logistica': {
    rrhh: { becarios: 4000, capacitacion: 18000, honorariosPF: 0, honorariosAsesores: 8000, asesoriaExterna: 0, auditorias: 5000, eventosIntegracion: 12000, otros: 3000 },
    admin: { licenciasDoc: 3000, mensajeria: 6000, papeleria: 2500, cafeteria: 7500, otros: 2000 },
    ventas: { asesoria: 0, pasajes: 8000, cuotasSuscripciones: 5000, accionesVentas: 0, otros: 1500 },
    operacion: { telefoniaFija: 6000, mueblesEnseres: 4000, gas: 15000, luzFuerza: 35000, agua: 5000, limpieza: 8000, vigilancia: 12000, rentaOficinas: 0, rentaBodegas: 120000, rentaMaquinaria: 25000, manttoEdificio: 8000, otros: 3000 },
    depreciacion: { construcciones: 18000, maqEquipo: 45000, eqComputo: 3000, mueblesEnseres: 2000, eqTransporte: 55000, eqComunicacion: 2000, amortSoftware: 3000, amortFianzas: 800, amortSeguros: 5000, amortRtaMaq: 15000, amortEqComp: 1500, otros: 1500 },
    ti: { consumibles: 3000, licenciasSoftware: 8000, internet: 4000, rentaEqComputo: 4000, manttoEquipo: 5000, otros: 2000 },
    contableFiscal: { impuestos: 8000, reservaIncobrables: 0, reservaObsoletos: 35000, noDeducibles: 4000, multasRecargos: 1000, actualizacion: 1500, otros: 500 },
    otrosGastos: { otros: 8000 },
  },
};

// ── CATEGORÍAS LABELS ───────────────────────────────────────
export const categoriaLabels = {
  rrhh: { label: 'Recursos Humanos del Área', icon: '👥', items: { becarios: 'Ayuda Becarios', capacitacion: 'Capacitación', honorariosPF: 'Honorarios Personas Físicas', honorariosAsesores: 'Honorarios Asesores / Consultores', asesoriaExterna: 'Asesoría Externa', auditorias: 'Auditorías Externas', eventosIntegracion: 'Eventos de Integración / Sociales', otros: 'Otros' } },
  admin: { label: 'Administración del Área', icon: '📋', items: { licenciasDoc: 'Licencias y Documentación Legal', mensajeria: 'Mensajería', papeleria: 'Papelería', cafeteria: 'Cafetería', otros: 'Otros' } },
  ventas: { label: 'Ventas del Área', icon: '💰', items: { asesoria: 'Asesoría en Ventas', pasajes: 'Pasajes y Estacionamiento', cuotasSuscripciones: 'Cuotas y Suscripciones', accionesVentas: 'Acciones de Ventas (Eventos, Patrocinios)', otros: 'Otros' } },
  operacion: { label: 'Operación del Área', icon: '⚙️', items: { telefoniaFija: 'Telefonía Fija', mueblesEnseres: 'Muebles y Enseres Menores', gas: 'Gas', luzFuerza: 'Luz y Fuerza', agua: 'Agua', limpieza: 'Limpieza (Compañía Externa)', vigilancia: 'Vigilancia (Compañía Externa)', rentaOficinas: 'Renta Oficinas', rentaBodegas: 'Renta Bodegas', rentaMaquinaria: 'Renta de Maquinaria', manttoEdificio: 'Mantenimiento de Edificio', otros: 'Otros' } },
  depreciacion: { label: 'Depreciación y Amortización', icon: '📉', items: { construcciones: "Dep'n. Construcciones", maqEquipo: "Dep'n. Maquinaria y Equipo", eqComputo: "Dep'n. Equipo de Cómputo", mueblesEnseres: "Dep'n. Muebles y Enseres", eqTransporte: "Dep'n. Equipo de Transporte", eqComunicacion: "Dep'n. Equipo de Comunicación", amortSoftware: 'Amort. Software', amortFianzas: 'Amort. Fianzas', amortSeguros: 'Amort. Seguros', amortRtaMaq: 'Amort. Rta Maq Der Uso', amortEqComp: 'Amort. Eq Comp Der Uso', otros: 'Otros' } },
  ti: { label: 'Tecnología del Área', icon: '💻', items: { consumibles: 'Consumibles de Informática', licenciasSoftware: 'Licencias de Software', internet: 'Internet', rentaEqComputo: 'Renta de Equipo Cómputo', manttoEquipo: 'Mantenimiento de Equipo', otros: 'Otros' } },
  contableFiscal: { label: 'Contable / Fiscal', icon: '🧾', items: { impuestos: 'Impuestos y Derechos', reservaIncobrables: 'Reserva Cuentas Incobrables', reservaObsoletos: 'Reserva Obsoletos', noDeducibles: 'No Deducibles', multasRecargos: 'Multas y Recargos', actualizacion: 'Actualización', otros: 'Otros' } },
  otrosGastos: { label: 'Otros Gastos', icon: '📦', items: { otros: 'Otros' } },
};

// ── NÓMINA LABELS ───────────────────────────────────────────
export const nominaLabels = {
  cargaSocial: [
    { key: 'sueldoBruto', label: 'Sueldos' },
    { key: 'aguinaldo', label: 'Aguinaldo' },
    { key: 'primaVac', label: 'Prima Vacacional' },
    { key: 'fondoAhorro', label: 'Fondo de Ahorro' },
    { key: 'cuotasIMSS', label: 'Cuotas IMSS' },
    { key: 'sar', label: '2% SAR' },
    { key: 'infonavit', label: '5% INFONAVIT' },
    { key: 'sobreNominas', label: '3% Sobre Nóminas' },
  ],
  prestaciones: [
    { key: 'seguroGMM', label: 'Seguro GMM' },
    { key: 'seguroVida', label: 'Seguro de Vida' },
    { key: 'telMovil', label: 'Telefonía Móvil' },
    { key: 'arrendAuto', label: 'Arrendamiento de Auto' },
    { key: 'gastosRep', label: 'Gastos de Representación' },
    { key: 'hospedaje', label: 'Hospedaje y Viáticos' },
  ],
};

// ── TREND DATA (últimos 6 meses) ────────────────────────────
export const trendData = [
  { mes: 'Nov 24', gastoTotal: 7250000, presupuesto: 7500000, nomina: 4100000, opex: 1800000, otros: 1350000 },
  { mes: 'Dic 24', gastoTotal: 8100000, presupuesto: 7500000, nomina: 4800000, opex: 1900000, otros: 1400000 },
  { mes: 'Ene 25', gastoTotal: 7400000, presupuesto: 7600000, nomina: 4200000, opex: 1750000, otros: 1450000 },
  { mes: 'Feb 25', gastoTotal: 7650000, presupuesto: 7700000, nomina: 4300000, opex: 1850000, otros: 1500000 },
  { mes: 'Mar 25', gastoTotal: 7800000, presupuesto: 7800000, nomina: 4400000, opex: 1900000, otros: 1500000 },
  { mes: 'Abr 25', gastoTotal: 7912451, presupuesto: 7800000, nomina: 4500000, opex: 1962451, otros: 1450000 },
];

// ── PRORRATEO GASTOS OPERATIVOS ─────────────────────────────
export const prorrateoOperativo = [
  { concepto: 'Telefonía Fija', mensual: 32800, costoPax: 416 },
  { concepto: 'Muebles y Enseres', mensual: 21500, costoPax: 272 },
  { concepto: 'Gas', mensual: 60000, costoPax: 759 },
  { concepto: 'Luz y Fuerza', mensual: 148400, costoPax: 1879 },
  { concepto: 'Agua', mensual: 21400, costoPax: 271 },
  { concepto: 'Limpieza', mensual: 45500, costoPax: 576 },
  { concepto: 'Vigilancia', mensual: 57400, costoPax: 727 },
  { concepto: 'Renta Oficinas', mensual: 195000, costoPax: 2468 },
  { concepto: 'Renta Bodegas', mensual: 215000, costoPax: 2722 },
  { concepto: 'Renta Maquinaria', mensual: 90000, costoPax: 1139 },
  { concepto: 'Mantenimiento Edificio', mensual: 39400, costoPax: 499 },
  { concepto: 'Otros', mensual: 13900, costoPax: 176 },
];

export const prorrateoDepreciacion = [
  { concepto: "Dep'n. Construcciones", mensual: 109500, costoPax: 1386 },
  { concepto: "Dep'n. Maquinaria y Equipo", mensual: 165000, costoPax: 2089 },
  { concepto: "Dep'n. Equipo de Cómputo", mensual: 53900, costoPax: 682 },
  { concepto: "Dep'n. Muebles y Enseres", mensual: 19200, costoPax: 243 },
  { concepto: "Dep'n. Equipo de Transporte", mensual: 153000, costoPax: 1937 },
  { concepto: "Dep'n. Equipo de Comunicación", mensual: 22700, costoPax: 287 },
  { concepto: 'Amort. Software', mensual: 63500, costoPax: 804 },
  { concepto: 'Amort. Fianzas', mensual: 6410, costoPax: 81 },
  { concepto: 'Amort. Seguros', mensual: 31100, costoPax: 394 },
  { concepto: 'Amort. Rta Maq Der Uso', mensual: 50000, costoPax: 633 },
  { concepto: 'Amort. Eq Comp Der Uso', mensual: 18060, costoPax: 229 },
  { concepto: 'Otros', mensual: 4500, costoPax: 57 },
];

// ── HELPERS ─────────────────────────────────────────────────
export function calcCeCoCostoNomina(cecoId) {
  const emps = empleados[cecoId] || [];
  return emps.reduce((acc, e) => {
    const cargaSocial = (e.sueldoBruto || 0) + (e.aguinaldo || 0) + (e.primaVac || 0) + (e.fondoAhorro || 0) + (e.cuotasIMSS || 0) + (e.sar || 0) + (e.infonavit || 0) + (e.sobreNominas || 0);
    const prestaciones = (e.seguroGMM || 0) + (e.seguroVida || 0) + (e.telMovil || 0) + (e.arrendAuto || 0) + (e.gastosRep || 0) + (e.hospedaje || 0);
    return acc + cargaSocial + prestaciones;
  }, 0);
}

export function calcCeCoGastos(cecoId) {
  const gastos = gastosPorCategoria[cecoId];
  if (!gastos) return 0;
  return Object.values(gastos).reduce((acc, cat) => acc + Object.values(cat).reduce((a, v) => a + v, 0), 0);
}

export function calcCeCoTotal(cecoId) {
  return calcCeCoCostoNomina(cecoId) + calcCeCoGastos(cecoId);
}

export function formatMXN(n) {
  if (n === undefined || n === null) return '$0';
  return '$' + Math.round(n).toLocaleString('es-MX');
}

export function formatPct(n) {
  return (n * 100).toFixed(1) + '%';
}
