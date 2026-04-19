import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  AreaChart, Area, CartesianGrid, Legend, Line,
} from 'recharts';
import {
  Building2, Users, DollarSign, TrendingDown, LayoutDashboard, Layers,
  ChevronRight, ChevronDown, ArrowUpRight, ArrowDownRight, AlertTriangle,
  Search, Download, Wallet, Briefcase, Calculator, X,
} from 'lucide-react';
import {
  companyInfo, capacidadGasto, tablaRentabilidad, costCenters, empleados,
  gastosPorCategoria, categoriaLabels, trendData, prorrateoOperativo,
  prorrateoDepreciacion, calcCeCoCostoNomina, calcCeCoGastos, calcCeCoTotal,
  formatMXN, formatPct,
} from './data/costCenterData';

const T = {
  bg: '#0c0d0f', surface: '#141518', surfaceAlt: '#1a1b1f', surfaceHover: '#1e2025',
  border: '#2a2b30', borderLight: '#35363c', yellow: '#f4c828',
  yellowDim: 'rgba(244,200,40,0.08)', yellowMid: 'rgba(244,200,40,0.15)',
  green: '#22c55e', greenDim: 'rgba(34,197,94,0.1)', red: '#ef4444', redDim: 'rgba(239,68,68,0.1)',
  cyan: '#06b6d4', purple: '#a78bfa', pink: '#ec4899', orange: '#f97316',
  text: '#f0f0f2', textSec: '#9ca3af', textMuted: '#6b7280',
  font: "'Plus Jakarta Sans','Inter',-apple-system,sans-serif",
  mono: "'JetBrains Mono','Fira Code',monospace",
  radius: 12, radiusSm: 8,
};
const COLORS = ['#f4c828','#4ecdc4','#ff6b6b','#a78bfa','#f97316','#06b6d4','#ec4899','#84cc16'];

function CTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.radiusSm, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ color: T.textSec, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || T.text, display: 'flex', gap: 8, justifyContent: 'space-between', marginBottom: 2 }}>
          <span>{p.name}</span>
          <span style={{ fontFamily: T.mono, fontWeight: 600 }}>{formatMXN(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

function StatCard({ label, value, sub, icon: Icon, trend, trendLabel, accent = T.yellow }) {
  const isNeg = trend < 0;
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{
      background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.radius,
      padding: '20px 24px', flex: 1, minWidth: 220, position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: accent }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <span style={{ color: T.textSec, fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
        {Icon && <Icon size={18} style={{ color: accent, opacity: 0.7 }} />}
      </div>
      <div style={{ fontFamily: T.mono, fontSize: 26, fontWeight: 700, color: T.text, letterSpacing: '-0.02em' }}>{value}</div>
      {(sub || trend !== undefined) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, fontSize: 11 }}>
          {trend !== undefined && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 3, padding: '2px 8px', borderRadius: 20,
              fontSize: 11, fontWeight: 600, fontFamily: T.mono,
              background: isNeg ? T.redDim : T.greenDim, color: isNeg ? T.red : T.green,
            }}>
              {isNeg ? <ArrowDownRight size={12} /> : <ArrowUpRight size={12} />}
              {Math.abs(trend).toFixed(1)}%
            </span>
          )}
          {sub && <span style={{ color: T.textMuted }}>{sub}</span>}
          {trendLabel && <span style={{ color: T.textMuted }}>{trendLabel}</span>}
        </div>
      )}
    </motion.div>
  );
}

function SH({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, marginTop: 32 }}>
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: T.text, margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 12, color: T.textMuted, margin: '4px 0 0' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.radius, padding: 24, ...style }}>
      {children}
    </motion.div>
  );
}

// ═══ TAB 1 — RESUMEN ═══
function Resumen() {
  const totalGasto = costCenters.reduce((a, c) => a + calcCeCoTotal(c.id), 0);
  const totalNomina = costCenters.reduce((a, c) => a + calcCeCoCostoNomina(c.id), 0);
  const totalOpex = totalGasto - totalNomina;
  const totalHC = costCenters.reduce((a, c) => a + c.headcount, 0);
  const cap = capacidadGasto;

  const cecoBreak = costCenters.map(c => ({
    name: c.name.split('/')[0].trim(), total: calcCeCoTotal(c.id),
    nomina: calcCeCoCostoNomina(c.id), gastos: calcCeCoGastos(c.id), color: c.color,
  })).sort((a, b) => b.total - a.total);

  const pieData = cecoBreak.map(c => ({ name: c.name, value: c.total, color: c.color }));

  const categoryTotals = {};
  Object.values(gastosPorCategoria).forEach(cats => {
    Object.entries(cats).forEach(([k, items]) => {
      categoryTotals[k] = (categoryTotals[k] || 0) + Object.values(items).reduce((a, v) => a + v, 0);
    });
  });
  const catData = Object.entries(categoryTotals)
    .map(([k, v], i) => ({ name: categoriaLabels[k]?.label || k, value: v, icon: categoriaLabels[k]?.icon, color: COLORS[i % COLORS.length] }))
    .sort((a, b) => b.value - a.value);

  return (
    <>
      {cap.capacidadGastoMes < 0 && (
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{
          background: 'linear-gradient(135deg,rgba(239,68,68,0.08),rgba(239,68,68,0.02))',
          border: '1px solid rgba(239,68,68,0.2)', borderRadius: T.radius, padding: '16px 20px',
          display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20,
        }}>
          <AlertTriangle size={22} style={{ color: T.red, flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.red }}>Alerta: Exceso en Presupuesto de Gastos</div>
            <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>
              El gasto actual excede la capacidad en <span style={{ fontFamily: T.mono, fontWeight: 600, color: T.red }}>{formatMXN(Math.abs(cap.capacidadGastoMes))}</span>
            </div>
          </div>
        </motion.div>
      )}

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
        <StatCard label="Gasto Total Mensual" value={formatMXN(totalGasto)} icon={DollarSign} trend={1.4} trendLabel="vs mes anterior" />
        <StatCard label="Nómina + Carga Social" value={formatMXN(totalNomina)} sub={`${((totalNomina/totalGasto)*100).toFixed(0)}% del gasto`} icon={Users} accent={T.cyan} />
        <StatCard label="OPEX (Sin nómina)" value={formatMXN(totalOpex)} sub={`${((totalOpex/totalGasto)*100).toFixed(0)}% del gasto`} icon={Layers} accent={T.purple} />
        <StatCard label="Headcount" value={totalHC.toString()} sub={`${formatMXN(totalGasto/totalHC)} / pax`} icon={Building2} accent={T.green} />
      </div>

      <SH title="Capacidad de Gasto" subtitle="Estado de resultados simplificado — Abril 2025" />
      <Card>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div>
            {[
              { l: 'Ingreso Total / Ventas', v: cap.ingresoTotal, a: T.green },
              { l: 'Costo de Ventas', v: cap.costoVentas, p: cap.costoVentasPct, a: T.textSec },
              { l: 'Utilidad Esperada', v: cap.utilidadEsperada, p: cap.utilidadPct, a: T.yellow },
              { l: 'Capacidad de Gasto / Mes', v: cap.capacidadGastoMes, p: cap.capacidadGastoPct, a: cap.capacidadGastoMes < 0 ? T.red : T.green },
              { l: 'Presupuesto Actual', v: cap.presupuestoGastosActual, a: T.orange },
              { l: 'Diferencia', v: cap.diferencia, a: cap.diferencia < 0 ? T.red : T.green },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 5 ? `1px solid ${T.border}` : 'none' }}>
                <span style={{ fontSize: 13, color: T.textSec }}>{r.l}</span>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontFamily: T.mono, fontSize: 15, fontWeight: 700, color: r.a }}>{formatMXN(r.v)}</span>
                  {r.p !== undefined && <span style={{ fontSize: 11, color: T.textMuted, marginLeft: 8 }}>{formatPct(r.p)}</span>}
                </div>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.textSec, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tabla de Rentabilidad Ideal</div>
            <div style={{ border: `1px solid ${T.border}`, borderRadius: T.radiusSm, overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '10px 14px', background: T.surfaceAlt, fontSize: 10, fontWeight: 600, color: T.textMuted, textTransform: 'uppercase' }}>
                <span>Ingreso Trim.</span><span style={{ textAlign: 'center' }}>Rentabilidad</span><span style={{ textAlign: 'right' }}>Gastos Ideal</span>
              </div>
              {tablaRentabilidad.map((r, i) => {
                const hl = i === 4;
                return (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '10px 14px', borderTop: `1px solid ${T.border}`, fontSize: 12, background: hl ? T.yellowDim : 'transparent' }}>
                    <span style={{ color: hl ? T.yellow : T.textSec }}>{r.rango}</span>
                    <span style={{ textAlign: 'center', fontFamily: T.mono, color: hl ? T.yellow : T.text }}>{formatPct(r.rentabilidadIdeal)}</span>
                    <span style={{ textAlign: 'right', fontFamily: T.mono, color: hl ? T.yellow : T.text }}>{formatPct(r.idealGastos)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Card>

      <SH title="Distribución por Centro de Costos" />
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <Card>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={cecoBreak} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} horizontal={false} />
              <XAxis type="number" tickFormatter={v => `$${(v/1e6).toFixed(1)}M`} tick={{ fill: T.textMuted, fontSize: 10 }} axisLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: T.textSec, fontSize: 11 }} axisLine={false} width={120} />
              <Tooltip content={<CTooltip />} />
              <Bar dataKey="nomina" name="Nómina" stackId="a" fill={T.yellow} />
              <Bar dataKey="gastos" name="Gastos" stackId="a" fill={T.cyan} radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 16 }}>Proporción por Área</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={2} stroke="none">
                {pieData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip content={<CTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 8 }}>
            {pieData.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                <span style={{ color: T.textSec, flex: 1 }}>{d.name}</span>
                <span style={{ fontFamily: T.mono, color: T.text, fontSize: 10 }}>{((d.value/totalGasto)*100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <SH title="Tendencia de Gastos" subtitle="Últimos 6 meses" />
      <Card>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="gy" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.yellow} stopOpacity={0.15} /><stop offset="100%" stopColor={T.yellow} stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
            <XAxis dataKey="mes" tick={{ fill: T.textMuted, fontSize: 11 }} axisLine={false} />
            <YAxis tickFormatter={v => `$${(v/1e6).toFixed(1)}M`} tick={{ fill: T.textMuted, fontSize: 10 }} axisLine={false} />
            <Tooltip content={<CTooltip />} />
            <Area type="monotone" dataKey="gastoTotal" name="Gasto Total" stroke={T.yellow} fill="url(#gy)" strokeWidth={2} />
            <Line type="monotone" dataKey="presupuesto" name="Presupuesto" stroke={T.textMuted} strokeDasharray="6 4" strokeWidth={1.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <SH title="Gastos por Categoría (Todas las áreas)" />
      <Card>
        {catData.map((c, i) => {
          const pct = (c.value / catData[0].value) * 100;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
              <span style={{ fontSize: 16, width: 28, textAlign: 'center' }}>{c.icon}</span>
              <span style={{ fontSize: 12, color: T.textSec, width: 200, flexShrink: 0 }}>{c.name}</span>
              <div style={{ flex: 1, height: 20, background: T.surfaceAlt, borderRadius: 4, overflow: 'hidden' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: i*0.05 }}
                  style={{ height: '100%', background: c.color, borderRadius: 4, opacity: 0.7 }} />
              </div>
              <span style={{ fontFamily: T.mono, fontSize: 12, fontWeight: 600, color: T.text, width: 100, textAlign: 'right' }}>{formatMXN(c.value)}</span>
            </div>
          );
        })}
      </Card>
    </>
  );
}

// ═══ TAB 2 — CENTROS DE COSTOS ═══
function CeCos() {
  const [sel, setSel] = useState(null);
  const [exp, setExp] = useState({});
  const toggle = k => setExp(p => ({ ...p, [k]: !p[k] }));

  const cecoData = costCenters.map(c => ({ ...c, nomina: calcCeCoCostoNomina(c.id), gastos: calcCeCoGastos(c.id), total: calcCeCoTotal(c.id) }));
  const totalG = cecoData.reduce((a, c) => a + c.total, 0);

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
        {cecoData.map(c => {
          const isSel = sel === c.id;
          return (
            <motion.div key={c.id} whileHover={{ y: -2 }} onClick={() => setSel(isSel ? null : c.id)}
              style={{
                background: isSel ? T.surfaceAlt : T.surface, border: `1px solid ${isSel ? c.color : T.border}`,
                borderRadius: T.radius, padding: '18px 20px', cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.2s',
              }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: c.color }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{c.name}</span>
                <span style={{ fontSize: 11, color: T.textMuted, background: T.surfaceAlt, padding: '2px 8px', borderRadius: 20 }}>{c.headcount} pax</span>
              </div>
              <div style={{ fontFamily: T.mono, fontSize: 20, fontWeight: 700, color: c.color }}>{formatMXN(c.total)}</div>
              <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 11 }}>
                <span style={{ color: T.textSec }}>Nómina: <span style={{ fontFamily: T.mono, color: T.text }}>{formatMXN(c.nomina)}</span></span>
                <span style={{ color: T.textSec }}>Gastos: <span style={{ fontFamily: T.mono, color: T.text }}>{formatMXN(c.gastos)}</span></span>
              </div>
              <div style={{ marginTop: 10, height: 4, background: T.surfaceAlt, borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: `${(c.total/totalG)*100}%`, height: '100%', background: c.color, borderRadius: 2, opacity: 0.7 }} />
              </div>
              <div style={{ fontSize: 10, color: T.textMuted, marginTop: 4, textAlign: 'right' }}>{((c.total/totalG)*100).toFixed(1)}% del total</div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <SH title={`Detalle: ${costCenters.find(c => c.id === sel)?.name}`} subtitle="Desglose completo"
              action={<button onClick={() => setSel(null)} style={{ background: 'none', border: 'none', color: T.textMuted, cursor: 'pointer', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}><X size={14} /> Cerrar</button>} />

            <Card style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: T.yellow, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Users size={16} /> Nómina y Carga Social</div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                      {['No.','Nombre','Puesto','Sueldo','Carga Soc.','Prestaciones','Total'].map(h => (
                        <th key={h} style={{ padding: '8px 10px', textAlign: h==='Nombre'||h==='Puesto'?'left':'right', color: T.textMuted, fontWeight: 600, fontSize: 10, textTransform: 'uppercase' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(empleados[sel]||[]).map(e => {
                      const cs = (e.aguinaldo||0)+(e.primaVac||0)+(e.fondoAhorro||0)+(e.cuotasIMSS||0)+(e.sar||0)+(e.infonavit||0)+(e.sobreNominas||0);
                      const pr = (e.seguroGMM||0)+(e.seguroVida||0)+(e.telMovil||0)+(e.arrendAuto||0)+(e.gastosRep||0)+(e.hospedaje||0);
                      return (
                        <tr key={e.id} style={{ borderBottom: `1px solid ${T.border}` }}>
                          <td style={{ padding: '10px', fontFamily: T.mono, fontSize: 10, color: T.textMuted }}>{e.id}</td>
                          <td style={{ padding: '10px', color: T.text, fontWeight: 500 }}>{e.nombre}</td>
                          <td style={{ padding: '10px', color: T.textSec }}>{e.puesto}</td>
                          <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono }}>{formatMXN(e.sueldoBruto)}</td>
                          <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, color: T.cyan }}>{formatMXN(cs)}</td>
                          <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, color: T.purple }}>{formatMXN(pr)}</td>
                          <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, fontWeight: 600, color: T.yellow }}>{formatMXN(e.sueldoBruto+cs+pr)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr style={{ borderTop: `2px solid ${T.yellow}` }}>
                      <td colSpan={3} style={{ padding: '10px', fontWeight: 700, color: T.yellow }}>TOTAL NÓMINA</td>
                      <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, fontWeight: 700, color: T.yellow }}>{formatMXN((empleados[sel]||[]).reduce((a,e)=>a+e.sueldoBruto,0))}</td>
                      <td colSpan={2}></td>
                      <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, fontWeight: 700, color: T.yellow, fontSize: 14 }}>{formatMXN(calcCeCoCostoNomina(sel))}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </Card>

            {gastosPorCategoria[sel] && Object.entries(gastosPorCategoria[sel]).map(([ck, items]) => {
              const ci = categoriaLabels[ck];
              const ct = Object.values(items).reduce((a,v)=>a+v,0);
              if (!ct) return null;
              const isOpen = exp[ck];
              return (
                <Card key={ck} style={{ marginBottom: 10, padding: 0 }}>
                  <div onClick={() => toggle(ck)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 16 }}>{ci?.icon}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{ci?.label || ck}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700, color: T.yellow }}>{formatMXN(ct)}</span>
                      {isOpen ? <ChevronDown size={16} style={{ color: T.textMuted }} /> : <ChevronRight size={16} style={{ color: T.textMuted }} />}
                    </div>
                  </div>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                        <div style={{ padding: '0 20px 14px', borderTop: `1px solid ${T.border}` }}>
                          {Object.entries(items).filter(([,v])=>v>0).map(([k,v]) => (
                            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${T.border}`, fontSize: 12 }}>
                              <span style={{ color: T.textSec }}>{ci?.items?.[k]||k}</span>
                              <span style={{ fontFamily: T.mono, color: T.text }}>{formatMXN(v)}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              );
            })}

            <Card style={{ background: 'linear-gradient(135deg,rgba(244,200,40,0.06),rgba(244,200,40,0.02))', borderColor: 'rgba(244,200,40,0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: T.yellow }}>TOTAL GASTO MENSUAL DEL ÁREA</span>
                <span style={{ fontFamily: T.mono, fontSize: 24, fontWeight: 700, color: T.yellow }}>{formatMXN(calcCeCoTotal(sel))}</span>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ═══ TAB 3 — NÓMINA ═══
function Nomina() {
  const [search, setSearch] = useState('');
  const all = costCenters.flatMap(c => (empleados[c.id]||[]).map(e => ({ ...e, cecoName: c.name, cecoColor: c.color })));
  const filt = all.filter(e => e.nombre.toLowerCase().includes(search.toLowerCase()) || e.puesto.toLowerCase().includes(search.toLowerCase()) || e.cecoName.toLowerCase().includes(search.toLowerCase()));

  const tS = all.reduce((a,e)=>a+e.sueldoBruto,0);
  const tCS = all.reduce((a,e)=>a+(e.aguinaldo||0)+(e.primaVac||0)+(e.fondoAhorro||0)+(e.cuotasIMSS||0)+(e.sar||0)+(e.infonavit||0)+(e.sobreNominas||0),0);
  const tP = all.reduce((a,e)=>a+(e.seguroGMM||0)+(e.seguroVida||0)+(e.telMovil||0)+(e.arrendAuto||0)+(e.gastosRep||0)+(e.hospedaje||0),0);

  const nomCeco = costCenters.map(c => ({
    name: c.name.split('/')[0].trim(),
    sueldos: (empleados[c.id]||[]).reduce((a,e)=>a+e.sueldoBruto,0),
    cargaSocial: (empleados[c.id]||[]).reduce((a,e)=>a+(e.aguinaldo||0)+(e.primaVac||0)+(e.fondoAhorro||0)+(e.cuotasIMSS||0)+(e.sar||0)+(e.infonavit||0)+(e.sobreNominas||0),0),
    prestaciones: (empleados[c.id]||[]).reduce((a,e)=>a+(e.seguroGMM||0)+(e.seguroVida||0)+(e.telMovil||0)+(e.arrendAuto||0)+(e.gastosRep||0)+(e.hospedaje||0),0),
    color: c.color,
  }));

  return (
    <>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
        <StatCard label="Total Sueldos" value={formatMXN(tS)} icon={DollarSign} />
        <StatCard label="Carga Social" value={formatMXN(tCS)} icon={Briefcase} accent={T.cyan} />
        <StatCard label="Prestaciones" value={formatMXN(tP)} icon={Wallet} accent={T.purple} />
        <StatCard label="Nómina Total" value={formatMXN(tS+tCS+tP)} icon={Calculator} accent={T.green} />
      </div>

      <SH title="Composición por Área" />
      <Card>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={nomCeco}>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
            <XAxis dataKey="name" tick={{ fill: T.textMuted, fontSize: 10 }} axisLine={false} angle={-30} textAnchor="end" height={60} />
            <YAxis tickFormatter={v=>`$${(v/1000).toFixed(0)}k`} tick={{ fill: T.textMuted, fontSize: 10 }} axisLine={false} />
            <Tooltip content={<CTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="sueldos" name="Sueldos" fill={T.yellow} stackId="a" />
            <Bar dataKey="cargaSocial" name="Carga Social" fill={T.cyan} stackId="a" />
            <Bar dataKey="prestaciones" name="Prestaciones" fill={T.purple} stackId="a" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <SH title="Directorio de Personal" subtitle={`${filt.length} empleados`}
        action={
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: T.textMuted }} />
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar..."
              style={{ background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: T.radiusSm, padding: '8px 12px 8px 32px', color: T.text, fontSize: 12, width: 260, outline: 'none', fontFamily: T.font }} />
          </div>
        } />
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                {['No.','Nombre','Puesto','Centro de Costos','Sueldo','Carga Soc.','Prestaciones','Total'].map(h => (
                  <th key={h} style={{ padding: '12px 14px', textAlign: h==='Nombre'||h==='Puesto'||h==='Centro de Costos'?'left':'right', color: T.textMuted, fontWeight: 600, fontSize: 10, textTransform: 'uppercase', background: T.surfaceAlt }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filt.map(e => {
                const cs = (e.aguinaldo||0)+(e.primaVac||0)+(e.fondoAhorro||0)+(e.cuotasIMSS||0)+(e.sar||0)+(e.infonavit||0)+(e.sobreNominas||0);
                const pr = (e.seguroGMM||0)+(e.seguroVida||0)+(e.telMovil||0)+(e.arrendAuto||0)+(e.gastosRep||0)+(e.hospedaje||0);
                return (
                  <tr key={e.id} style={{ borderBottom: `1px solid ${T.border}` }}>
                    <td style={{ padding: '10px 14px', fontFamily: T.mono, fontSize: 10, color: T.textMuted }}>{e.id}</td>
                    <td style={{ padding: '10px 14px', color: T.text, fontWeight: 500 }}>{e.nombre}</td>
                    <td style={{ padding: '10px 14px', color: T.textSec }}>{e.puesto}</td>
                    <td style={{ padding: '10px 14px' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: 2, background: e.cecoColor }} /><span style={{ color: T.textSec, fontSize: 11 }}>{e.cecoName}</span></span></td>
                    <td style={{ padding: '10px 14px', textAlign: 'right', fontFamily: T.mono }}>{formatMXN(e.sueldoBruto)}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right', fontFamily: T.mono, color: T.cyan }}>{formatMXN(cs)}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right', fontFamily: T.mono, color: T.purple }}>{formatMXN(pr)}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right', fontFamily: T.mono, fontWeight: 600, color: T.yellow }}>{formatMXN(e.sueldoBruto+cs+pr)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

// ═══ TAB 4 — PRORRATEO ═══
function Prorrateo() {
  const totalHC = costCenters.reduce((a,c)=>a+c.headcount,0);
  const totalOp = prorrateoOperativo.reduce((a,p)=>a+p.mensual,0);
  const totalDep = prorrateoDepreciacion.reduce((a,p)=>a+p.mensual,0);

  const renderTbl = (data, title, icon) => (
    <Card style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: T.yellow, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>{icon} {title}</div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
        <thead><tr style={{ borderBottom: `1px solid ${T.border}` }}>
          {['Concepto','Prom. Mensual','Costo x PAX','%'].map(h => (
            <th key={h} style={{ padding: '8px 10px', textAlign: h==='Concepto'?'left':'right', color: T.textMuted, fontWeight: 600, fontSize: 10, textTransform: 'uppercase' }}>{h}</th>
          ))}
        </tr></thead>
        <tbody>{data.map((r,i) => {
          const tot = data.reduce((a,x)=>a+x.mensual,0);
          return (
            <tr key={i} style={{ borderBottom: `1px solid ${T.border}` }}>
              <td style={{ padding: '10px', color: T.textSec }}>{r.concepto}</td>
              <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, color: T.text }}>{formatMXN(r.mensual)}</td>
              <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, color: T.cyan }}>{formatMXN(r.costoPax)}</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8 }}>
                  <div style={{ width: 60, height: 6, background: T.surfaceAlt, borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${(r.mensual/tot)*100}%`, height: '100%', background: T.yellow, borderRadius: 3 }} />
                  </div>
                  <span style={{ fontFamily: T.mono, fontSize: 10, color: T.textMuted, width: 40 }}>{((r.mensual/tot)*100).toFixed(1)}%</span>
                </div>
              </td>
            </tr>
          );
        })}</tbody>
        <tfoot><tr style={{ borderTop: `2px solid ${T.yellow}` }}>
          <td style={{ padding: '10px', fontWeight: 700, color: T.yellow }}>TOTAL</td>
          <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, fontWeight: 700, color: T.yellow }}>{formatMXN(data.reduce((a,r)=>a+r.mensual,0))}</td>
          <td style={{ padding: '10px', textAlign: 'right', fontFamily: T.mono, fontWeight: 700, color: T.yellow }}>{formatMXN(data.reduce((a,r)=>a+r.costoPax,0))}</td>
          <td></td>
        </tr></tfoot>
      </table>
    </Card>
  );

  return (
    <>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
        <StatCard label="Headcount" value={totalHC.toString()} icon={Users} />
        <StatCard label="OPEX / mes" value={formatMXN(totalOp)} sub={`${formatMXN(totalOp/totalHC)} / pax`} icon={Building2} accent={T.cyan} />
        <StatCard label="D&A / mes" value={formatMXN(totalDep)} sub={`${formatMXN(totalDep/totalHC)} / pax`} icon={TrendingDown} accent={T.purple} />
      </div>

      <SH title="Asignación por CeCo" subtitle="Prorrateo proporcional al headcount" />
      <Card>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={costCenters.map(c => ({ name: c.name.split('/')[0].trim(), opex: Math.round((c.headcount/totalHC)*totalOp), da: Math.round((c.headcount/totalHC)*totalDep) }))}>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
            <XAxis dataKey="name" tick={{ fill: T.textMuted, fontSize: 10 }} axisLine={false} angle={-30} textAnchor="end" height={60} />
            <YAxis tickFormatter={v=>`$${(v/1000).toFixed(0)}k`} tick={{ fill: T.textMuted, fontSize: 10 }} axisLine={false} />
            <Tooltip content={<CTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="opex" name="OPEX" fill={T.yellow} radius={[4,4,0,0]} />
            <Bar dataKey="da" name="D&A" fill={T.purple} radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {renderTbl(prorrateoOperativo, 'Gasto Operativo Mensual', <Building2 size={16} />)}
      {renderTbl(prorrateoDepreciacion, 'Depreciación & Amortización', <TrendingDown size={16} />)}
    </>
  );
}

// ═══ MAIN ═══
const TABS = [
  { id: 'resumen', label: 'Resumen Ejecutivo', icon: LayoutDashboard },
  { id: 'cecos', label: 'Centros de Costos', icon: Building2 },
  { id: 'nomina', label: 'Nómina', icon: Users },
  { id: 'prorrateo', label: 'Prorrateo', icon: Layers },
];

export default function App() {
  const [tab, setTab] = useState('resumen');
  const Map = { resumen: Resumen, cecos: CeCos, nomina: Nomina, prorrateo: Prorrateo };
  const Active = Map[tab];

  return (
    <div style={{ minHeight: '100vh', background: T.bg, color: T.text, fontFamily: T.font, display: 'flex', flexDirection: 'column' }}>
      <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(12,13,15,0.85)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', height: 64, maxWidth: 1440, margin: '0 auto', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: T.yellow, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 18, color: '#000' }}>A</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: T.text, letterSpacing: '-0.02em' }}>AXON</div>
                <div style={{ fontSize: 9, color: T.textMuted, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Centros de Costos</div>
              </div>
            </div>
            <div style={{ width: 1, height: 28, background: T.border, margin: '0 4px' }} />
            <div style={{ fontSize: 11, color: T.textMuted }}>
              <span style={{ color: T.textSec, fontWeight: 500 }}>{companyInfo.name.split(',')[0]}</span>
              <span style={{ margin: '0 8px', opacity: 0.3 }}>|</span>
              <span>{companyInfo.periodo}</span>
            </div>
          </div>
          <button style={{ background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: T.radiusSm, padding: '8px 14px', color: T.textSec, fontSize: 11, cursor: 'pointer', fontFamily: T.font, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download size={13} /> Exportar
          </button>
        </div>
        <div style={{ display: 'flex', gap: 2, padding: '0 32px', maxWidth: 1440, margin: '0 auto', width: '100%' }}>
          {TABS.map(t => {
            const a = tab === t.id;
            const I = t.icon;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                padding: '10px 18px', background: a ? T.yellowDim : 'transparent', border: 'none',
                borderBottom: `2px solid ${a ? T.yellow : 'transparent'}`, color: a ? T.yellow : T.textSec,
                cursor: 'pointer', fontSize: 12, fontWeight: a ? 600 : 400, fontFamily: T.font,
                display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.2s', borderRadius: '8px 8px 0 0',
              }}>
                <I size={14} />{t.label}
              </button>
            );
          })}
        </div>
      </header>

      <main style={{ flex: 1, padding: '24px 32px 64px', maxWidth: 1440, width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <Active />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer style={{ padding: '16px 32px', borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 10, color: T.textMuted }}>
        <span>© 2025 Axon B2B — Powered by AI</span>
        <span>Dashboard de Centros de Costos y Gastos</span>
        <span style={{ fontFamily: T.mono }}>info@axonb2b.ai</span>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{margin:0;background:${T.bg}}
        ::-webkit-scrollbar{width:6px;height:6px}
        ::-webkit-scrollbar-track{background:${T.bg}}
        ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px}
        input::placeholder{color:${T.textMuted}}
      `}</style>
    </div>
  );
}
