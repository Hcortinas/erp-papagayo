import Topbar from '../../components/Topbar'
import KpiCard from '../../components/KpiCard'
import StatusPill from '../../components/StatusPill'
import DataTable from '../../components/DataTable'
import styles from './Dashboard.module.css'

const ALERTS = [
  { id: 1, titulo: 'Contrato de servicio vence', sub: 'Limpieza · en 8 días',       variant: 'amber', label: 'Pendiente' },
  { id: 2, titulo: 'Mantenimiento HVAC Sala 3',  sub: 'Asignado a Técnico B',        variant: 'red',   label: 'Urgente'  },
  { id: 3, titulo: 'Nómina quincenal',            sub: 'Procesamiento 25 jul',        variant: 'blue',  label: 'Próximo'  },
  { id: 4, titulo: 'Inventario sala interactiva', sub: 'Última revisión: hace 30 d.', variant: 'amber', label: 'Revisión' },
  { id: 5, titulo: 'Licencia de software CAD',   sub: 'Vence en 15 días',            variant: 'green', label: 'Al día'   },
]

const MODULE_ROWS = [
  { id: 1, modulo: 'Recursos Humanos', responsable: 'Lic. Sandra Morales', acceso: 'Hoy 09:14', estado: 'Activo',      estadoV: 'green', registros: 47     },
  { id: 2, modulo: 'Contabilidad',     responsable: 'C.P. Ricardo Vázquez',acceso: 'Hoy 08:52', estado: 'Activo',      estadoV: 'green', registros: 1203   },
  { id: 3, modulo: 'Jurídica',         responsable: 'Lic. Ana Fuentes',    acceso: 'Ayer 17:30', estado: 'Activo',      estadoV: 'green', registros: 88     },
  { id: 4, modulo: 'Mantenimiento',    responsable: 'Ing. Luis Herrera',   acceso: 'Hoy 07:00', estado: 'Con alertas', estadoV: 'amber', registros: 156    },
  { id: 5, modulo: 'Museografía',      responsable: 'Mtra. Claudia Ríos',  acceso: 'Hoy 10:20', estado: 'Activo',      estadoV: 'green', registros: 34     },
]

const BUDGET_BARS = [
  { label: 'Recursos Humanos', pct: 72, color: '#1D9E75' },
  { label: 'Mantenimiento',    pct: 58, color: '#EF9F27' },
  { label: 'Museografía',      pct: 81, color: '#378ADD' },
  { label: 'Sistemas',         pct: 45, color: '#7F77DD' },
  { label: 'Administrativa',   pct: 63, color: '#D85A30' },
]

const COLUMNS = [
  { key: 'modulo',      label: 'Módulo' },
  { key: 'responsable', label: 'Responsable' },
  { key: 'acceso',      label: 'Último acceso' },
  { key: 'estado',      label: 'Estado', render: (v, row) => <StatusPill label={v} variant={row.estadoV} /> },
  { key: 'registros',   label: 'Registros' },
]

export default function Dashboard() {
  return (
    <>
      <Topbar title="Dashboard" badge="Vista general" />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Personal activo"             value="47"     sub="↑ 3 este mes"       subColor="#1D9E75" />
          <KpiCard label="Presupuesto ejecutado"        value="68%"    sub="Q2 2025 · $2.4M" />
          <KpiCard label="Órdenes de mantenimiento"     value="12"     sub="5 urgentes"         subColor="#D85A30" />
          <KpiCard label="Visitantes este mes"          value="8,340"  sub="↑ 12% vs anterior"  subColor="#1D9E75" />
        </div>

        <div className={styles.panels}>
          <div className={styles.panel}>
            <p className={styles.panelTitle}>Ejecución presupuestal por módulo</p>
            {BUDGET_BARS.map(b => (
              <div key={b.label} className={styles.barRow}>
                <span className={styles.barLabel}>{b.label}</span>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{ width: `${b.pct}%`, background: b.color }} />
                </div>
                <span className={styles.barVal}>{b.pct}%</span>
              </div>
            ))}
          </div>

          <div className={styles.panel}>
            <p className={styles.panelTitle}>Alertas y pendientes</p>
            {ALERTS.map(a => (
              <div key={a.id} className={styles.alertRow}>
                <div>
                  <div className={styles.alertTitle}>{a.titulo}</div>
                  <div className={styles.alertSub}>{a.sub}</div>
                </div>
                <StatusPill label={a.label} variant={a.variant} />
              </div>
            ))}
          </div>
        </div>

        <DataTable columns={COLUMNS} rows={MODULE_ROWS} />
      </div>
    </>
  )
}
