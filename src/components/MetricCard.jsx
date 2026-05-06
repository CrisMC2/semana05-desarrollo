import styles from './MetricCard.module.css'

/**
 * MetricCard – muestra una métrica clave de la misión.
 * Demuestra: props tipadas con JSDoc, CSS Modules con hash, composición.
 *
 * @param {Object} props
 * @param {string} props.label     - Nombre de la métrica
 * @param {string} props.value     - Valor principal
 * @param {string} props.unit      - Unidad descriptiva
 * @param {string} props.trend     - Texto de tendencia
 * @param {boolean} props.trendUp  - true = tendencia positiva
 * @param {string} props.icon      - Emoji/icono representativo
 * @param {string} props.color     - Color del acento superior
 */
function MetricCard({ label, value, unit, trend, trendUp, icon, color }) {
  return (
    <article
      className={styles.card}
      style={{ '--accent-color': color }}
      aria-label={`Métrica: ${label}`}
    >
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <span className={styles.icon} aria-hidden="true">{icon}</span>
      </div>

      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        <span className={styles.unit}>{unit}</span>
      </div>

      <span className={`${styles.trend} ${trendUp ? styles.trendUp : styles.trendDown}`}>
        {trendUp ? '▲' : '▼'} {trend}
      </span>
    </article>
  )
}

export default MetricCard
