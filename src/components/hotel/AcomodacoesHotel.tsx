import { Users } from 'lucide-react'
import { foto } from '@/lib/fotos'

const acomodacoes = [
  {
    img: 'Quartos - 6.jpg',
    nome: 'Quartos Coletivos',
    desc: '24 quartos com beliches. Opções com ar-condicionado ou ventilador, nas alas frente ao campo, lado hotel e lado refeitório.',
    capacidade: '9 a 11 pessoas por quarto',
  },
  {
    img: 'Quartos - 8.jpg',
    nome: 'Suítes Departamentais',
    desc: '4 suítes com ar-condicionado, para líderes de departamentos, palestrantes e pequenas equipes.',
    capacidade: '4 pessoas por suíte',
  },
  {
    img: 'Quartos - 9.jpg',
    nome: 'Suítes Administração',
    desc: '3 suítes com ar-condicionado na área administrativa, para quem busca mais privacidade.',
    capacidade: '3 pessoas por suíte',
  },
]

export default function AcomodacoesHotel() {
  return (
    <section id="acomodacoes" className="py-24 px-5 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <div className="eyebrow mb-4">Acomodações</div>
          <h2 className="text-4xl md:text-5xl mb-4" style={{ color: '#13293D' }}>Hospedagem para até 265 pessoas</h2>
          <p className="text-base" style={{ color: '#6B7280' }}>
            Quartos e suítes para grupos de todos os tamanhos, no mesmo espaço do auditório e do refeitório.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {acomodacoes.map(({ img, nome, desc, capacidade }) => (
            <article key={nome} className="group flex flex-col">
              <div className="overflow-hidden rounded-3xl mb-5 aspect-[4/3]">
                <img src={foto(img)} alt={nome} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h3 className="text-2xl mb-2" style={{ color: '#13293D' }}>{nome}</h3>
              <p className="text-sm leading-relaxed flex-1" style={{ color: '#6B7280' }}>{desc}</p>
              <div className="mt-4 pt-4 text-sm font-semibold flex items-center gap-2" style={{ borderTop: '1px solid var(--line)', color: '#13293D' }}>
                <Users size={15} style={{ color: '#F97316' }} />
                {capacidade}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <a href="#reserva" className="btn btn-primary">Consultar disponibilidade</a>
        </div>
      </div>
    </section>
  )
}
