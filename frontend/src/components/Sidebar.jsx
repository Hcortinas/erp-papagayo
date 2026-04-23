import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import styles from './Sidebar.module.css'

const MODULES = [
  { path: '/',            label: 'Dashboard',           icon: '⊞', color: '#E1F5EE', text: '#0F6E56' },
  { path: '/rrhh',        label: 'Recursos Humanos',    icon: '👤', color: '#E6F1FB', text: '#185FA5' },
  { path: '/contabilidad',label: 'Contabilidad',        icon: '₱',  color: '#E1F5EE', text: '#0F6E56' },
  { path: '/juridica',    label: 'Jurídica',            icon: '⚖',  color: '#FAEEDA', text: '#854F0B' },
  { path: '/administrativa',label:'Administrativa',     icon: '📋', color: '#FAECE7', text: '#993C1D' },
  { path: '/mantenimiento',label: 'Mantenimiento',      icon: '🔧', color: '#FAEEDA', text: '#854F0B' },
  { path: '/materiales',  label: 'Recursos Materiales', icon: '📦', color: '#EAF3DE', text: '#3B6D11' },
  { path: '/sistemas',    label: 'Sistemas',            icon: '💻', color: '#EEEDFE', text: '#534AB7' },
  { path: '/museografia', label: 'Museografía',         icon: '🎨', color: '#FBEAF0', text: '#993556' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const initials = user?.username?.slice(0, 2).toUpperCase() || 'AD'

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div className={styles.logoText}>
          <span>ERP Papagayo</span>
          <small>Museo Interactivo</small>
        </div>
      </div>

      <nav className={styles.nav}>
        <p className={styles.navLabel}>General</p>
        {MODULES.slice(0, 1).map(m => <NavItem key={m.path} {...m} />)}
        <p className={styles.navLabel}>Módulos</p>
        {MODULES.slice(1).map(m => <NavItem key={m.path} {...m} />)}
      </nav>

      <div className={styles.userArea}>
        <div className={styles.avatar} style={{ background: '#E1F5EE', color: '#0F6E56' }}>
          {initials}
        </div>
        <div className={styles.userInfo}>
          <span>{user?.username || 'Admin'}</span>
          <small>{user?.rol || 'superusuario'}</small>
        </div>
        <button className={styles.logoutBtn} onClick={logout} title="Cerrar sesión">⇥</button>
      </div>
    </aside>
  )
}

function NavItem({ path, label, icon, color, text }) {
  return (
    <NavLink
      to={path}
      end={path === '/'}
      className={({ isActive }) =>
        `${styles.navItem} ${isActive ? styles.active : ''}`
      }
    >
      <span className={styles.navIcon} style={{ background: color, color: text }}>{icon}</span>
      {label}
    </NavLink>
  )
}
