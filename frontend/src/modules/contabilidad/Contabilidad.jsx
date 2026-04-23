import Topbar from '../../components/Topbar'
import KpiCard from '../../components/KpiCard'
import DataTable from '../../components/DataTable'
import StatusPill from '../../components/StatusPill'
import styles from '../rrhh/RRHH.module.css'

const ESTATUS_V = { autorizado: 'green', en_revision: 'blue', rechazado: 'red', borrador: 'gray', pagado: 'purple' }

const POLIZAS = [
  { id: 1, folio: 'POL-2025-0441', tipo: 'egreso',       concepto: 'Nómina quincenal',       area: 'RRHH',          importe: '$148,320', fecha: '01/07/2025', estatus: 'autorizado'  },
  { id: 2, folio: 'POL-2025-0440', tipo: 'egreso',       concepto: 'Servicio limpieza',       area: 'Administrativa', importe: '$28,000',  fecha: '30/06/2025', estatus: 'autorizado'  },
  { id: 3, folio: 'POL-2025-0439', tipo: 'egreso',       concepto: 'Refacciones HVAC',        area: 'Mantenimiento', importe: '$34,500',  fecha: '28/06/2025', estatus: 'en_revision' },
  { id: 4, folio: 'POL-2025-0438', tipo: 'egreso',       concepto: 'Licencias software',      area: 'Sistemas',      importe: '$18,750',  fecha: '25/06/2025', estatus: 'autorizado'  },
  { id: 5, folio: 'POL-2025-0437', tipo: 'egreso',       concepto: 'Material museográfico',   area: 'Museografía',   importe: '$62,000',  fecha: '20/06/2025', estatus: 'rechazado'   },
  { id: 6, folio: 'POL-2025-0436', tipo: 'ingreso',      concepto: 'Subsidio gubernamental',  area: 'Dirección',     importe: '$850,000', fecha: '15/06/2025', estatus: 'autorizado'  },
]

const TIPO_LABEL = { ingreso: 'Ingreso', egreso: 'Egreso', diario: 'Diario', transferencia: 'Transferencia' }

const COLUMNS = [
  { key: 'folio',    label: 'Folio', width: 140 },
  { key: 'tipo',     label: 'Tipo',  render: v => TIPO_LABEL[v] || v },
  { key: 'concepto', label: 'Concepto' },
  { key: 'area',     label: 'Área' },
  { key: 'importe',  label: 'Importe', width: 110 },
  { key: 'fecha',    label: 'Fecha',   width: 100 },
  { key: 'estatus',  label: 'Estado',  render: v => <StatusPill label={v.replace('_', ' ')} variant={ESTATUS_V[v] || 'gray'} /> },
]

export default function Contabilidad() {
  return (
    <>
      <Topbar title="Contabilidad" badge="Presupuesto · Pólizas · CxP" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Presupuesto anual"    value="$4.2M" />
          <KpiCard label="Ejercido acumulado"   value="$2.86M" subColor="#D85A30" />
          <KpiCard label="Disponible"           value="$1.34M" subColor="#1D9E75" />
          <KpiCard label="Pólizas este mes"     value="41" />
        </div>
        <DataTable columns={COLUMNS} rows={POLIZAS} />
      </div>
    </>
  )
}
