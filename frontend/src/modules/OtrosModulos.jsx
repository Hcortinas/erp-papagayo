import Topbar from '../../components/Topbar'
import KpiCard from '../../components/KpiCard'
import DataTable from '../../components/DataTable'
import StatusPill from '../../components/StatusPill'
import styles from '../rrhh/RRHH.module.css'

const CONTRATOS = [
  { id: 1, numero: 'CONT-2024-031', proveedor: 'Seguridad Privada SA', objeto: 'Servicio de vigilancia',      vencimiento: '31/08/2025', estatus: 'por_renovar',   ev: 'amber' },
  { id: 2, numero: 'CONT-2025-012', proveedor: 'TechServ MX',          objeto: 'Mantenimiento servidores',    vencimiento: '15/12/2025', estatus: 'vigente',       ev: 'green' },
  { id: 3, numero: 'CONT-2025-007', proveedor: 'Editorial Océano',      objeto: 'Licencia contenidos',         vencimiento: '01/01/2026', estatus: 'vigente',       ev: 'green' },
  { id: 4, numero: 'CONT-2024-055', proveedor: 'Limpieza Integral',     objeto: 'Servicio de intendencia',    vencimiento: '15/07/2025', estatus: 'urgente',       ev: 'red'   },
  { id: 5, numero: 'CONT-2025-019', proveedor: 'Seguros Banorte',       objeto: 'Póliza inmueble',            vencimiento: '30/09/2025', estatus: 'vigente',       ev: 'green' },
]

const COL_JURIDICA = [
  { key: 'numero',      label: 'Contrato',   width: 130 },
  { key: 'proveedor',   label: 'Proveedor' },
  { key: 'objeto',      label: 'Objeto' },
  { key: 'vencimiento', label: 'Vencimiento', width: 110 },
  { key: 'estatus',     label: 'Estado', render: (v, row) => <StatusPill label={v.replace('_', ' ')} variant={row.ev} /> },
]

export function Juridica() {
  return (
    <>
      <Topbar title="Jurídica" badge="Contratos · Litigios · Convenios" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Contratos vigentes"   value="88" />
          <KpiCard label="Vencen en 30 días"    value="6"  subColor="#D85A30" />
          <KpiCard label="Litigios activos"     value="3"  subColor="#EF9F27" />
          <KpiCard label="Convenios firmados"   value="14" />
        </div>
        <DataTable columns={COL_JURIDICA} rows={CONTRATOS} />
      </div>
    </>
  )
}

// ── ADMINISTRATIVA ────────────────────────────────────────────
const TRAMITES = [
  { id: 1, folio: 'ADM-2025-0203', tipo: 'Solicitud de compra',  solicitante: 'C. Ríos',    destino: 'Museografía',   estatus: 'en_autorizacion', ev: 'amber' },
  { id: 2, folio: 'ADM-2025-0202', tipo: 'Vale de caja chica',   solicitante: 'L. Herrera', destino: 'Contabilidad',  estatus: 'aprobado',        ev: 'green' },
  { id: 3, folio: 'ADM-2025-0201', tipo: 'Permiso de acceso',    solicitante: 'P. García',  destino: 'Sistemas',      estatus: 'aprobado',        ev: 'green' },
  { id: 4, folio: 'ADM-2025-0200', tipo: 'Solicitud de viáticos',solicitante: 'A. Fuentes', destino: 'Dirección',     estatus: 'en_revision',     ev: 'blue'  },
  { id: 5, folio: 'ADM-2025-0199', tipo: 'Alta de personal',     solicitante: 'S. Morales', destino: 'RRHH',          estatus: 'completado',      ev: 'green' },
]

const COL_ADMIN = [
  { key: 'folio',       label: 'Folio',       width: 140 },
  { key: 'tipo',        label: 'Tipo trámite' },
  { key: 'solicitante', label: 'Solicitante',  width: 110 },
  { key: 'destino',     label: 'Área destino', width: 120 },
  { key: 'estatus',     label: 'Estatus', render: (v, row) => <StatusPill label={v.replace(/_/g,' ')} variant={row.ev} /> },
]

export function Administrativa() {
  return (
    <>
      <Topbar title="Administrativa" badge="Trámites · Oficios · Compras" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Trámites en proceso" value="34" />
          <KpiCard label="Completados hoy"     value="12" subColor="#1D9E75" />
          <KpiCard label="Pendientes respuesta" value="8" subColor="#D85A30" />
          <KpiCard label="Proveedores activos"  value="27" />
        </div>
        <DataTable columns={COL_ADMIN} rows={TRAMITES} />
      </div>
    </>
  )
}

// ── MANTENIMIENTO ─────────────────────────────────────────────
const OTS = [
  { id: 1, numero: 'OT-0312', descripcion: 'Falla sistema A/C',      ubicacion: 'Sala 3 - Física', tecnico: 'J. Torres',  prioridad: 'urgente', pv: 'red',   estatus: 'en_proceso',      ev: 'amber' },
  { id: 2, numero: 'OT-0311', descripcion: 'Pantalla táctil rota',   ubicacion: 'Sala 1 - Entrada',tecnico: 'R. Díaz',    prioridad: 'urgente', pv: 'red',   estatus: 'esperando_pieza', ev: 'amber' },
  { id: 3, numero: 'OT-0310', descripcion: 'Luminaria quemada',      ubicacion: 'Corredor B',      tecnico: 'J. Torres',  prioridad: 'media',   pv: 'amber', estatus: 'completada',      ev: 'green' },
  { id: 4, numero: 'OT-0309', descripcion: 'Revisión bomba de agua', ubicacion: 'Cuarto técnico',  tecnico: 'R. Díaz',    prioridad: 'normal',  pv: 'gray',  estatus: 'programada',      ev: 'blue'  },
  { id: 5, numero: 'OT-0308', descripcion: 'Pintura área exterior',  ubicacion: 'Fachada Norte',   tecnico: 'Contratista',prioridad: 'normal',  pv: 'gray',  estatus: 'programada',      ev: 'blue'  },
]

const COL_MANT = [
  { key: 'numero',      label: 'OT',         width: 90 },
  { key: 'descripcion', label: 'Descripción' },
  { key: 'ubicacion',   label: 'Ubicación' },
  { key: 'tecnico',     label: 'Técnico',    width: 110 },
  { key: 'prioridad',   label: 'Prioridad',  render: (v, row) => <StatusPill label={v} variant={row.pv} /> },
  { key: 'estatus',     label: 'Estado',     render: (v, row) => <StatusPill label={v.replace(/_/g,' ')} variant={row.ev} /> },
]

export function Mantenimiento() {
  return (
    <>
      <Topbar title="Mantenimiento" badge="Órdenes de trabajo · Activos" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Órdenes urgentes"      value="5"  subColor="#D85A30" />
          <KpiCard label="Preventivo programado" value="7" />
          <KpiCard label="Cerradas este mes"     value="23" subColor="#1D9E75" />
          <KpiCard label="Activos registrados"   value="148" />
        </div>
        <DataTable columns={COL_MANT} rows={OTS} />
      </div>
    </>
  )
}

// ── MATERIALES ────────────────────────────────────────────────
const ARTICULOS = [
  { id: 1, codigo: 'MAT-0041', articulo: 'Resina epóxica 1kg',    categoria: 'Museografía',   existencia: 3,  minimo: 10, estatus: 'bajo_stock', ev: 'red'   },
  { id: 2, codigo: 'MAT-0038', articulo: 'Cable UTP Cat6 (rollo)',categoria: 'Sistemas',      existencia: 12, minimo: 5,  estatus: 'ok',         ev: 'green' },
  { id: 3, codigo: 'MAT-0025', articulo: 'Papel bond A4 (resma)', categoria: 'Oficina',       existencia: 8,  minimo: 20, estatus: 'revisar',    ev: 'amber' },
  { id: 4, codigo: 'MAT-0019', articulo: 'Foco LED 12W',          categoria: 'Mantenimiento', existencia: 45, minimo: 20, estatus: 'ok',         ev: 'green' },
  { id: 5, codigo: 'MAT-0011', articulo: 'Tóner impresora HP',    categoria: 'Oficina',       existencia: 2,  minimo: 4,  estatus: 'bajo_stock', ev: 'red'   },
]

const COL_MAT = [
  { key: 'codigo',      label: 'Código',    width: 100 },
  { key: 'articulo',    label: 'Artículo' },
  { key: 'categoria',   label: 'Categoría', width: 120 },
  { key: 'existencia',  label: 'Existencia',width: 90  },
  { key: 'minimo',      label: 'Mínimo',    width: 80  },
  { key: 'estatus',     label: 'Estado', render: (v, row) => <StatusPill label={v.replace('_',' ')} variant={row.ev} /> },
]

export function Materiales() {
  return (
    <>
      <Topbar title="Recursos Materiales" badge="Inventario · Almacén · Solicitudes" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Artículos en inventario" value="412" />
          <KpiCard label="Bajo stock mínimo"        value="18" subColor="#D85A30" />
          <KpiCard label="Solicitudes pendientes"   value="6"  subColor="#EF9F27" />
          <KpiCard label="Proveedores"              value="23" />
        </div>
        <DataTable columns={COL_MAT} rows={ARTICULOS} />
      </div>
    </>
  )
}

// ── SISTEMAS ──────────────────────────────────────────────────
const TICKETS = [
  { id: 1, ticket: 'TKT-0088', descripcion: 'No imprime en red',          area: 'Administrativa', asignado: 'P. García',   prioridad: 'media', pv: 'amber', estatus: 'en_proceso', ev: 'amber' },
  { id: 2, ticket: 'TKT-0087', descripcion: 'Acceso VPN caído',           area: 'Dirección',      asignado: 'P. García',   prioridad: 'alta',  pv: 'red',   estatus: 'resuelto',   ev: 'green' },
  { id: 3, ticket: 'TKT-0086', descripcion: 'App kiosco sala 2 cuelga',   area: 'Museografía',    asignado: 'Sin asignar', prioridad: 'alta',  pv: 'red',   estatus: 'nuevo',      ev: 'blue'  },
  { id: 4, ticket: 'TKT-0085', descripcion: 'Backup no completó',         area: 'Sistemas',       asignado: 'P. García',   prioridad: 'media', pv: 'amber', estatus: 'en_proceso', ev: 'amber' },
  { id: 5, ticket: 'TKT-0084', descripcion: 'Correo no llega',            area: 'RRHH',           asignado: 'P. García',   prioridad: 'baja',  pv: 'gray',  estatus: 'resuelto',   ev: 'green' },
]

const COL_SIS = [
  { key: 'ticket',      label: 'Ticket',    width: 100 },
  { key: 'descripcion', label: 'Descripción' },
  { key: 'area',        label: 'Área',      width: 120 },
  { key: 'asignado',    label: 'Asignado',  width: 110 },
  { key: 'prioridad',   label: 'Prioridad', render: (v, row) => <StatusPill label={v} variant={row.pv} /> },
  { key: 'estatus',     label: 'Estado',    render: (v, row) => <StatusPill label={v.replace('_',' ')} variant={row.ev} /> },
]

export function Sistemas() {
  return (
    <>
      <Topbar title="Sistemas" badge="Infraestructura · Soporte · Red" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Uptime servidores"  value="98.2%" subColor="#1D9E75" />
          <KpiCard label="Tickets abiertos"   value="7"     subColor="#EF9F27" />
          <KpiCard label="Dispositivos activos" value="34" />
          <KpiCard label="Licencias vigentes" value="12" />
        </div>
        <DataTable columns={COL_SIS} rows={TICKETS} />
      </div>
    </>
  )
}

// ── MUSEOGRAFÍA ───────────────────────────────────────────────
const EXHIBICIONES = [
  { id: 1, clave: 'EXH-2025-08', nombre: 'Universo en tus manos',        sala: 'Sala Astronomía',  responsable: 'C. Ríos',      tipo: 'permanente', tv: 'blue',  estatus: 'abierta',        ev: 'green' },
  { id: 2, clave: 'EXH-2025-07', nombre: 'Cuerpo Humano Interactivo',    sala: 'Sala Ciencias',    responsable: 'M. Sandoval',  tipo: 'permanente', tv: 'blue',  estatus: 'abierta',        ev: 'green' },
  { id: 3, clave: 'EXH-2025-11', nombre: 'Tabasco: Agua y Vida',         sala: 'Sala Temporal',    responsable: 'C. Ríos',      tipo: 'temporal',   tv: 'amber', estatus: 'en_montaje',     ev: 'amber' },
  { id: 4, clave: 'EXH-2025-12', nombre: 'Robots del Futuro',            sala: 'Sala Digital',     responsable: 'M. Sandoval',  tipo: 'temporal',   tv: 'amber', estatus: 'en_planeacion',  ev: 'blue'  },
  { id: 5, clave: 'EXH-2024-03', nombre: 'Mariposas de México',          sala: 'Sala Naturaleza',  responsable: 'C. Ríos',      tipo: 'permanente', tv: 'blue',  estatus: 'en_restauracion',ev: 'gray'  },
]

const COL_MUS = [
  { key: 'clave',       label: 'Clave',       width: 120 },
  { key: 'nombre',      label: 'Exhibición' },
  { key: 'sala',        label: 'Sala' },
  { key: 'responsable', label: 'Responsable', width: 120 },
  { key: 'tipo',        label: 'Tipo',        render: (v, row) => <StatusPill label={v} variant={row.tv} /> },
  { key: 'estatus',     label: 'Estado',      render: (v, row) => <StatusPill label={v.replace(/_/g,' ')} variant={row.ev} /> },
]

export function Museografia() {
  return (
    <>
      <Topbar title="Museografía" badge="Exhibiciones · Colecciones · Salas" onNew={() => {}} />
      <div className={styles.content}>
        <div className={styles.kpiGrid}>
          <KpiCard label="Exhibiciones"       value="34" />
          <KpiCard label="En montaje activo"  value="8"  subColor="#1D9E75" />
          <KpiCard label="En restauración"    value="3"  subColor="#EF9F27" />
          <KpiCard label="Salas registradas"  value="9" />
        </div>
        <DataTable columns={COL_MUS} rows={EXHIBICIONES} />
      </div>
    </>
  )
}
