import styles from './Topbar.module.css'

export default function Topbar({ title, badge, onNew }) {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>
      <div className={styles.right}>
        {onNew && (
          <button className={styles.btnPrimary} onClick={onNew}>
            + Nuevo
          </button>
        )}
      </div>
    </header>
  )
}
