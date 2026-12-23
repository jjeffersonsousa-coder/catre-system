import { Award, Heart, TreePine, Shield } from 'lucide-react'
import { foto } from '@/lib/fotos'

const destaques = [
  {
    icon: TreePine,
    title: 'Natureza preservada',
    desc: 'Localizado em Penedo, no sopé do Parque Nacional do Itatiaia.',
  },
  {
    icon: Heart,
    title: 'Missão adventista',
    desc: 'Centro de treinamento, retiros e eventos da Associação Rio Sul.',
  },
  {
    icon: Award,
    title: 'Tradição e acolhimento',
    desc: 'Anos de experiência recebendo retiros, treinamentos e eventos cristãos.',
  },
  {
    icon: Shield,
    title: 'Segurança e conforto',
    desc: 'Infraestrutura completa com equipe dedicada ao seu bem-estar.',
  },
]

export default function SobreHotel() {
  return (
    <section id="sobre" className="py-24 px-5 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div
              className="eyebrow inline-block text-xs font-bold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
              style={{ color: '#006494', background: '#E8F4F8' }}
            >
              Sobre o CATRE
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-6 leading-tight"
              style={{ color: '#13293D' }}
            >
              Um espaço criado para transformar vidas
            </h2>
            <div className="space-y-4 text-base leading-relaxed" style={{ color: '#4B5563' }}>
              <p>
                O CATRE — Centro Adventista de Treinamento — é o principal centro de
                capacitação e eventos da Associação Rio Sul da Igreja Adventista do Sétimo Dia, localizado
                em Penedo, Itatiaia/RJ.
              </p>
              <p>
                Cercado pela exuberante natureza do Parque Nacional do Itatiaia, o CATRE oferece uma
                infraestrutura completa para retiros espirituais, treinamentos, convenções, acampamentos e
                eventos institucionais com hospedagem para até 265 pessoas.
              </p>
              <p>
                Nossa missão é proporcionar um ambiente acolhedor, seguro e inspirador onde grupos possam
                vivenciar momentos de crescimento espiritual, aprendizado e comunhão.
              </p>
            </div>

            <a href="#reserva" className="btn btn-primary mt-8">
              Faça sua Reserva
            </a>
          </div>

          {/* Fotos */}
          <div className="grid grid-cols-2 gap-4">
            <img src={foto('Área Externa - 11.jpg')} alt="Vista aérea do CATRE" loading="lazy"
              className="col-span-2 w-full h-64 sm:h-80 object-cover rounded-3xl" />
            <img src={foto('Área Externa - 8.jpg')} alt="Pergolado na área externa" loading="lazy"
              className="w-full h-40 sm:h-52 object-cover rounded-3xl" />
            <img src={foto('Auditório - 7.jpg')} alt="Evento no auditório" loading="lazy"
              className="w-full h-40 sm:h-52 object-cover rounded-3xl" />
          </div>
        </div>

        {/* Destaques */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-12" style={{ borderTop: '1px solid var(--line)' }}>
          {destaques.map(({ icon: Icon, title, desc }) => (
            <div key={title}>
              <Icon size={26} strokeWidth={1.6} style={{ color: '#006494' }} />
              <h3 className="text-lg mt-4 mb-2" style={{ color: '#13293D' }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
