'use client'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const f = (name: string) => `/fotos/${encodeURIComponent(name)}`

const slides = [
  {
    foto: f('Área Externa - 1.jpg'),
    title: 'Um lugar para se reconectar',
    subtitle: 'Retiros, eventos e capacitações em meio à natureza de Itatiaia',
  },
  {
    foto: f('Piscina - 1.jpg'),
    title: 'Natureza & Espiritualidade',
    subtitle: 'Estrutura completa para grupos de até 265 pessoas em Itatiaia, RJ',
  },
  {
    foto: f('Auditório-1.jpg'),
    title: 'Espaços para cada momento',
    subtitle: 'Auditórios, piscina, campo, quadra, refeitório e muito mais',
  },
  {
    foto: f('Quartos - 1.jpg'),
    title: 'Acomodações confortáveis',
    subtitle: 'Quartos bem equipados para grupos de todos os tamanhos',
  },
  {
    foto: f('Campo - 1.jpg'),
    title: 'Área de lazer completa',
    subtitle: 'Campo, quadra poliesportiva e amplos espaços ao ar livre',
  },
]

export default function HeroHotel() {
  const [current, setCurrent] = useState(0)
  const [loaded, setLoaded] = useState<boolean[]>(slides.map(() => false))

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  // Pré-carrega a próxima foto
  useEffect(() => {
    slides.forEach((s, i) => {
      const img = new Image()
      img.src = s.foto
      img.onload = () => setLoaded(prev => { const n = [...prev]; n[i] = true; return n })
    })
  }, [])

  const prev = () => setCurrent(c => (c - 1 + slides.length) % slides.length)
  const next = () => setCurrent(c => (c + 1) % slides.length)

  return (
    <section className="relative flex items-end overflow-hidden" style={{ minHeight: '100svh' }}>
      {/* Slides de foto */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1400ms]"
          style={{
            opacity: i === current ? 1 : 0,
            backgroundImage: `url('${slide.foto}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: i === current ? 'scale(1.06)' : 'scale(1)',
            transition: 'opacity 1.4s ease, transform 8s ease-out',
          }}
        />
      ))}

      {/* Overlay: escurece embaixo, onde fica o texto */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(10,24,36,0.45) 0%, rgba(10,24,36,0.15) 35%, rgba(10,24,36,0.85) 100%)' }} />

      {/* Conteúdo alinhado à esquerda */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-28 pt-40">
        <div className="eyebrow fade-up" style={{ color: '#A8DADC' }}>
          Centro Adventista · Itatiaia, RJ
        </div>

        <h1 key={current} className="fade-up text-white mt-5 mb-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl leading-[1.05]">
          {slides[current].title}
        </h1>

        <p key={`s${current}`} className="fade-up text-lg md:text-xl mb-9 max-w-xl" style={{ color: 'rgba(255,255,255,0.88)', animationDelay: '.15s' }}>
          {slides[current].subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-14">
          <a href="#reserva" className="btn btn-primary">Solicitar reserva</a>
          <a href="#galeria" className="btn btn-ghost">Ver fotos</a>
        </div>

        {/* Números */}
        <div className="flex flex-wrap gap-x-12 gap-y-5 pt-7" style={{ borderTop: '1px solid rgba(255,255,255,0.22)' }}>
          {[
            { val: '265', label: 'leitos' },
            { val: '31', label: 'quartos e suítes' },
            { val: '300', label: 'lugares no auditório' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>{s.val}</div>
              <div className="text-xs mt-1 uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Controles */}
      <div className="absolute bottom-8 right-5 sm:right-8 z-20 flex items-center gap-3">
        <div className="hidden sm:flex gap-2 mr-3">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} aria-label={`Foto ${i + 1}`}
              className="rounded-full transition-all"
              style={{ width: i === current ? 28 : 8, height: 8, background: i === current ? '#F97316' : 'rgba(255,255,255,0.45)' }} />
          ))}
        </div>
        <button onClick={prev} aria-label="Anterior"
          className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:bg-white/25"
          style={{ background: 'rgba(255,255,255,0.14)', color: 'white', backdropFilter: 'blur(6px)' }}>
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} aria-label="Próxima"
          className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:bg-white/25"
          style={{ background: 'rgba(255,255,255,0.14)', color: 'white', backdropFilter: 'blur(6px)' }}>
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  )
}
