import styles from './KpiCard.module.css'

export default function KpiCard({ label, value, sub, subColor }) {
  return (
    <div className={styles.card}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value} style={subColor ? { color: subColor } : {}}>
        {value}
      </div>
      {sub && <div className={styles.sub}>{sub}</div>}
    </div>
  )
}
