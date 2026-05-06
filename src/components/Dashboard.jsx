import MetricCard from './MetricCard'
import MissionCard from './MissionCard'
import StatusBadge from './StatusBadge'

/** Estilos inline del layout general — contrasta con CSS Modules de las tarjetas */
const layout = {
  wrapper: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '24px 16px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  navbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 0',
    borderBottom: '1px solid #1e2d5a',
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: 800,
    background: 'linear-gradient(135deg, #3b82f6, #a855f7)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.02em',
  },
  navMeta: {
    fontSize: '0.75rem',
    color: '#475569',
  },
  sectionTitle: {
    fontSize: '0.7rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    color: '#475569',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  divider: {
    flex: 1,
    height: '1px',
    background: '#1e2d5a',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
  },
  missionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
  },
  footer: {
    textAlign: 'center',
    fontSize: '0.75rem',
    color: '#334155',
    paddingTop: '16px',
    borderTop: '1px solid #1e2d5a',
  },
}

/**
 * Dashboard – componente presentacional.
 * Recibe datos via props y los distribuye a hijos.
 * Demuestra flujo unidireccional y composición con children.
 *
 * @param {Object} props
 * @param {Array}  props.metrics  - Array de métricas
 * @param {Array}  props.missions - Array de misiones
 */
function Dashboard({ metrics, missions }) {
  const now = new Date().toLocaleString('es-PE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <div style={layout.wrapper}>
      {/* ── Navbar ── */}
      <nav style={layout.navbar} aria-label="Barra de navegación">
        <div style={layout.logoGroup}>
          <span aria-hidden="true" style={{ fontSize: '1.5rem' }}>🚀</span>
          <span style={layout.logoText}>AstroMetrics</span>
        </div>
        <span style={layout.navMeta}>Mission Control · {now}</span>
      </nav>

      {/* ── Métricas ── */}
      <section aria-labelledby="metrics-heading">
        <h2 id="metrics-heading" style={layout.sectionTitle}>
          Indicadores Clave
          <span style={layout.divider} />
        </h2>
        <div style={layout.metricsGrid}>
          {metrics.map((m) => (
            <MetricCard
              key={m.id}
              label={m.label}
              value={m.value}
              unit={m.unit}
              trend={m.trend}
              trendUp={m.trendUp}
              icon={m.icon}
              color={m.color}
            />
          ))}
        </div>
      </section>

      {/* ── Misiones ── */}
      <section aria-labelledby="missions-heading">
        <h2 id="missions-heading" style={layout.sectionTitle}>
          Misiones
          <span style={layout.divider} />
        </h2>
        <div style={layout.missionsGrid}>
          {missions.map((m) => (
            /*
              Composición con children: Dashboard decide qué badge
              renderizar y lo inyecta en MissionCard sin que éste
              conozca a StatusBadge → bajo acoplamiento.
            */
            <MissionCard
              key={m.id}
              name={m.name}
              target={m.target}
              crew={m.crew}
              launch={m.launch}
              eta={m.eta}
              description={m.description}
            >
              <StatusBadge status={m.status} />
            </MissionCard>
          ))}
        </div>
      </section>

      <footer style={layout.footer}>
        AstroMetrics v1.0 · React {/* CSR: todo este DOM fue generado en el cliente */}
        · Práctica Semana 5 – Ingeniería de Sistemas UNCP
      </footer>
    </div>
  )
}

export default Dashboard
