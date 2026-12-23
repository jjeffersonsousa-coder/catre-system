import {
  Wifi, Utensils, Waves, Dumbbell, TreePine, Music,
  Mic2, BookOpen, Car, Moon, Coffee, Users
} from 'lucide-react'
import { foto } from '@/lib/fotos'

const espacos = [
  { img: 'Auditório - 6.jpg', nome: 'Auditório', desc: '300 lugares, palco, painel de LED e sonorização.', classe: 'sm:col-span-2 sm:row-span-2' },
  { img: 'Refeitório - 1.jpg', nome: 'Refeitório', desc: 'Refeições preparadas pela equipe.', classe: 'sm:col-span-2' },
  { img: 'Piscina - 1.jpg', nome: 'Piscina e quadra', desc: 'Lazer ao ar livre.', classe: '' },
  { img: 'Campo - 1.jpg', nome: 'Campo', desc: 'Espaço para esportes e dinâmicas.', classe: '' },
]

const amenidades = [
  { icon: Utensils, label: 'Refeitório' },
  { icon: Waves, label: 'Piscina' },
  { icon: TreePine, label: 'Área Verde' },
  { icon: Wifi, label: 'Wi-Fi' },
  { icon: Mic2, label: 'Auditório' },
  { icon: Music, label: 'Sonorização' },
  { icon: Dumbbell, label: 'Quadra Esportiva' },
  { icon: BookOpen, label: 'Sala de Estudo' },
  { icon: Car, label: 'Estacionamento' },
  { icon: Moon, label: 'Dormitórios' },
  { icon: Coffee, label: 'Lanchonete' },
  { icon: Users, label: 'Salas de Reunião' },
]

export default function AmenidadesHotel() {
  return (
    <section id="estrutura" className="py-24 px-5" style={{ background: 'var(--sand)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <div className="eyebrow mb-4">Infraestrutura</div>
          <h2 className="text-4xl md:text-5xl mb-4" style={{ color: '#13293D' }}>Tudo em um só lugar</h2>
          <p className="text-base" style={{ color: '#6B7280' }}>
            Estrutura completa para que seu evento ou retiro aconteça sem deslocamentos.
          </p>
        </div>

        <div className="grid sm:grid-cols-4 auto-rows-[220px] gap-4 mb-10">
          {espacos.map(e => (
            <figure key={e.nome} className={`relative overflow-hidden rounded-3xl group ${e.classe}`}>
              <img src={foto(e.img)} alt={e.nome} loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,24,36,0.85), transparent 60%)' }} />
              <figcaption className="absolute bottom-0 p-5 text-white">
                <h3 className="text-xl">{e.nome}</h3>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.78)' }}>{e.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <ul className="flex flex-wrap gap-2.5">
          {amenidades.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-sm font-medium"
              style={{ border: '1px solid var(--line)', color: '#374151' }}>
              <Icon size={16} style={{ color: '#006494' }} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
