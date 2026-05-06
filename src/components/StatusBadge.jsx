/**
 * StatusBadge – demostración de estilado con inline styles.
 * Los estilos se calculan en JS según el prop `status`,
 * sin colisiones de CSS porque no hay clases globales.
 *
 * @param {{ status: 'active'|'completed'|'critical'|'monitoring' }} props
 */

const CONFIG = {
  active:     { label: '● Activa',      bg: 'rgba(34,197,94,0.15)',  color: '#22c55e', border: 'rgba(34,197,94,0.3)' },
  completed:  { label: '✓ Completada',  bg: 'rgba(59,130,246,0.15)', color: '#3b82f6', border: 'rgba(59,130,246,0.3)' },
  critical:   { label: '⚠ Crítica',     bg: 'rgba(239,68,68,0.15)',  color: '#ef4444', border: 'rgba(239,68,68,0.3)' },
  monitoring: { label: '◎ Monitoreo',   bg: 'rgba(245,158,11,0.15)', color: '#f59e0b', border: 'rgba(245,158,11,0.3)' },
}

function StatusBadge({ status }) {
  const cfg = CONFIG[status] ?? CONFIG.monitoring

  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.02em',
    background: cfg.bg,
    color: cfg.color,
    border: `1px solid ${cfg.border}`,
  }

  return <span style={style}>{cfg.label}</span>
}

export default StatusBadge
