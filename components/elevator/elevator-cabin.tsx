'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { floorMedia } from '@/lib/elevator-config'

interface ElevatorCabinProps {
  currentFloor: number
  doorsOpen: boolean
}

export function ElevatorCabin({ currentFloor, doorsOpen }: ElevatorCabinProps) {
  const media = floorMedia[currentFloor]
  const [isFlashing, setIsFlashing] = useState(false)

  // Toda vez que o andar mudar, a gente dispara o efeito de piscar
  useEffect(() => {
    setIsFlashing(true)
    const timer = setTimeout(() => setIsFlashing(false), 200) // Duração do "piscado"
    return () => clearTimeout(timer)
  }, [currentFloor])

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* Textura de aço escovado no fundo (Paredes laterais) */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 1px,
              rgba(255,255,255,0.03) 1px,
              rgba(255,255,255,0.03) 2px
            ),
            linear-gradient(
              180deg,
              #3a3f47 0%,
              #4a5058 15%,
              #5a6068 50%,
              #4a5058 85%,
              #3a3f47 100%
            )
          `,
        }}
      />

      {/* Teto com painéis LED e efeito glow */}
      <div className="absolute inset-x-0 top-0 h-20 z-30">
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, #2a2e36 0%, #3a3f47 100%)`,
            boxShadow: 'inset 0 -4px 20px rgba(0,0,0,0.5)',
          }}
        />
        
        <div className="relative flex h-full items-center justify-center gap-6 px-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="relative">
              {/* Glow externo que aumenta ao piscar */}
              <motion.div 
                className="absolute -inset-4 rounded-lg"
                animate={{ 
                  opacity: isFlashing ? 1 : 0.6,
                  scale: isFlashing ? 1.2 : 1
                }}
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.4) 0%, transparent 70%)',
                  filter: 'blur(8px)',
                }}
              />
              {/* Painel LED que brilha mais forte */}
              <motion.div 
                className="relative h-4 w-24 rounded-sm"
                animate={{ 
                  backgroundColor: isFlashing ? '#ffffff' : '#f0f0f0',
                  boxShadow: isFlashing 
                    ? `0 0 50px rgba(255,255,255,1), 0 0 80px rgba(255,255,255,0.6)` 
                    : `0 0 30px rgba(255,255,255,0.8), 0 0 60px rgba(255,255,255,0.4)`
                }}
                style={{
                  background: 'linear-gradient(180deg, #ffffff 0%, #f0f0f0 50%, #e0e0e0 100%)',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Área central - Cenário */}
      <div className="absolute inset-0 top-20 overflow-hidden">
        {/* Moldura das portas */}
        <div 
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 60px rgba(0,0,0,0.8)',
          }}
        />

        <div className="absolute inset-0 bg-black flex items-center justify-center">
          {/* Efeito de flash de luz também nas paredes internas ao passar */}
          <motion.div 
            className="absolute inset-0 z-10 pointer-events-none"
            animate={{ backgroundColor: isFlashing ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0)' }}
          />

          {media?.type === 'video' ? (
            <video
              key={media.src}
              src={media.src}
              autoPlay
              loop
              playsInline
              muted={!doorsOpen}
              className="h-full w-full object-cover z-0"
              onCanPlay={(e) => {
                const video = e.target as HTMLVideoElement;
                video.volume = 1.0;
              }}
            />
          ) : media?.type === 'image' ? (
            <img
              key={media.src}
              src={media.src}
              alt={`Andar ${currentFloor}`}
              className="h-full w-full object-cover z-0"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900">
              <div className="text-8xl font-bold text-white/10">{currentFloor}</div>
            </div>
          )}
        </div>

        {/* Portas animadas */}
        <motion.div
          className="absolute bottom-0 left-0 top-0 w-1/2 z-20 border-r border-black/30"
          style={{ background: 'linear-gradient(90deg, #3a3f47, #5a6068)' }}
          animate={{ x: doorsOpen ? '-100%' : 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        />
        <motion.div
          className="absolute bottom-0 right-0 top-0 w-1/2 z-20 border-l border-black/30"
          style={{ background: 'linear-gradient(-90deg, #3a3f47, #5a6068)' }}
          animate={{ x: doorsOpen ? '100%' : 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  )
}