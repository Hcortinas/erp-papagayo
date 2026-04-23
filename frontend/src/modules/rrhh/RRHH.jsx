import { useQuery } from '@tanstack/react-query'
import { rrhhApi } from '../../api/rrhh'
import Topbar from '../../components/Topbar'
import KpiCard from '../../components/KpiCard'
import DataTable from '../../components/DataTable'
import StatusPill from '../../components/StatusPill'
import styles from './RRHH.module.css'

const ESTATUS_VARIANT = {
  activo: 'green', baja: 'red', licencia: 'amber', suspendido: 'gray',
}

const CONTRATO_LABEL = {
  base: 'Base', contrato: 'Contrato', honorarios: 'Honorarios', confianza: 'Confianza',
}

// Datos demo para cuando el backend no está conectado
const DEMO_EMPLEADOS = [
  { id: 1, numero_empleado: 'EMP-001', nombre_completo: 'Sandra Morales López',    area: 'RRHH',          puesto: 'Jefa de Recursos Humanos', tipo_contrato: 'base',     estatus: 'activo'   },
  { id: 2, numero_empleado: 'EMP-002', nombre_completo: 'Luis Herrera Gómez',      area: 'Mantenimiento', puesto: 'Jefe de Mantenimiento',    tipo_contrato: 'base',     estatus: 'activo'   },
  { id: 3, numero_empleado: 'EMP-003', nombre_completo: 'Claudia Ríos Méndez',     area: 'Museografía',   puesto: 'Museógrafa Senior',        tipo_contrato: 'base',     estatus: 'activo'   },
  { id: 4, numero_empleado: 'EMP-004', nombre_completo: 'Pedro García Ruiz',       area: 'Sistemas',      puesto: 'Analista TI',              tipo_contrato: 'contrato', estatus: 'activo'   },
  { id: 5, numero_empleado: 'EMP-005', nombre_completo: 'María Jiménez Castillo',  area: 'Administrativa',puesto: 'Asistente Administrativa',  tipo_contrato: 'base',     estatus: 'activo'   },
]

const COLUMNS = [
  { key: 'numero_empleado', label: 'No. Empleado', width: 110 },
  { key: 'nombre_completo', label: 'Nombre completo' },
  { key: 'area',            label: 'Área' },
  { key: 'puesto',          label: 'Puesto' },
  { key: 'tipo_contrato',   label: 'Contrato', render: v => CONTRATO_LABEL[v] || v },
  {
    key: 'estatus', label: 'Estatus',
    render: v => <StatusPill label={v} variant={ESTATUS_VARIANT[v] || 'gray'} />
  },
]

export default function RRHH() {
  const { data: empleados = DEMO_EMPLEADOS, isLoading } = useQuery({
    queryKey: ['empleados'],
    queryFn: rrhhApi.getEmpleados,
    placeholderData: DEMO_EMPLEADOS,
  })

  const activos  = empleados.filter(e => e.estatus === 'activo').length
  const contratos = empleados.filter(e => e.tipo_contrato === 'contrato').length

  return (
    <>
      <Topbar title="Recursos Humanos" badge="Personal · Nómina · Asistencia" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Personal total"   value={empleados.length} />
          <KpiCard label="Activos"          value={activos}   subColor="#1D9E75" />
          <KpiCard label="Contratos"        value={contratos} subColor="#EF9F27" />
          <KpiCard label="Vacantes abiertas" value="5"        subColor="#185FA5" />
        </div>
        <DataTable columns={COLUMNS} rows={empleados} loading={isLoading} />
      </div>
    </>
  )
}
