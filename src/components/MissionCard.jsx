import styles from './MissionCard.module.css'

/**
 * MissionCard – tarjeta de detalle de misión.
 * Demuestra el patrón children: el padre (<Dashboard>) decide
 * qué componente de estado renderizar sin acoplarse a él.
 *
 * @param {Object}    props
 * @param {string}    props.name        - Nombre de la misión
 * @param {string}    props.target      - Destino u objetivo
 * @param {number}    props.crew        - Tripulantes (0 = no tripulada)
 * @param {string}    props.launch      - Fecha de lanzamiento
 * @param {string}    props.eta         - ETA estimada
 * @param {string}    props.description - Descripción breve
 * @param {React.ReactNode} props.children - Badge de estado inyectado por el padre
 */
function MissionCard({ name, target, crew, launch, eta, description, children }) {
  return (
    <article className={styles.card} aria-label={`Misión: ${name}`}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.name}>{name}</span>
          <span className={styles.target}>▸ {target}</span>
        </div>
        {/* children: el padre compone qué badge de estado mostrar */}
        {children}
      </div>

      <p className={styles.description}>{description}</p>

      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <span className={styles.metaKey}>Tripulación</span>
          <span className={styles.metaVal}>{crew === 0 ? 'No tripulada' : `${crew} astronautas`}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaKey}>Lanzamiento</span>
          <span className={styles.metaVal}>{launch}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaKey}>ETA</span>
          <span className={styles.metaVal}>{eta}</span>
        </div>
      </div>
    </article>
  )
}

export default MissionCard
