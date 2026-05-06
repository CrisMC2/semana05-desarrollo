import Dashboard from './components/Dashboard'

/**
 * App – componente raíz y orquestador.
 * Solo declara datos y delega toda la presentación a <Dashboard>.
 * Sin lógica de negocio ni JSX de presentación aquí.
 */

/** @type {Array<{id:number, label:string, value:string, unit:string, trend:string, trendUp:boolean, icon:string, color:string}>} */
const METRICS = [
  {
    id: 1,
    label: 'Misiones Activas',
    value: '7',
    unit: 'en curso',
    trend: '+2 este mes',
    trendUp: true,
    icon: '🛸',
    color: '#3b82f6',
  },
  {
    id: 2,
    label: 'Satélites Desplegados',
    value: '142',
    unit: 'en órbita',
    trend: '+8 este año',
    trendUp: true,
    icon: '📡',
    color: '#a855f7',
  },
  {
    id: 3,
    label: 'Tasa de Éxito',
    value: '94.8',
    unit: '%',
    trend: '-0.4% vs Q3',
    trendUp: false,
    icon: '🎯',
    color: '#22c55e',
  },
  {
    id: 4,
    label: 'Distancia Total',
    value: '2.4M',
    unit: 'km recorridos',
    trend: '+340K km',
    trendUp: true,
    icon: '🌌',
    color: '#f59e0b',
  },
]

/** @type {Array<{id:number, name:string, target:string, status:'active'|'completed'|'critical'|'monitoring', crew:number, launch:string, eta:string, description:string}>} */
const MISSIONS = [
  {
    id: 1,
    name: 'Artemis VII',
    target: 'Órbita Lunar',
    status: 'active',
    crew: 4,
    launch: '2026-02-14',
    eta: '2026-06-30',
    description:
      'Misión de larga duración para establecer la primera estación orbital lunar permanente.',
  },
  {
    id: 2,
    name: 'Mars Pathfinder II',
    target: 'Superficie de Marte',
    status: 'completed',
    crew: 0,
    launch: '2025-07-01',
    eta: '2026-01-15',
    description:
      'Rover autónomo que completó el mapeo geológico del cráter Jezero con éxito.',
  },
  {
    id: 3,
    name: 'Europa Explorer',
    target: 'Luna de Júpiter',
    status: 'critical',
    crew: 0,
    launch: '2026-01-10',
    eta: '2028-11-20',
    description:
      'Sonda en tránsito con falla menor en panel solar — operando al 73% de capacidad.',
  },
  {
    id: 4,
    name: 'Voyager-X',
    target: 'Espacio Interestelar',
    status: 'monitoring',
    crew: 0,
    launch: '2023-09-05',
    eta: '2040-01-01',
    description:
      'Sonda de largo alcance que transmite datos del heliopausa. Señal con retraso de 22h.',
  },
]

function App() {
  return <Dashboard metrics={METRICS} missions={MISSIONS} />
}

export default App
