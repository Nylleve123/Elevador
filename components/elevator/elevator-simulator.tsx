'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion' // Importamos o motion aqui
import { useElevator } from '@/hooks/use-elevator'
import { ElevatorCabin } from './elevator-cabin'
import { ControlPanel } from './control-panel'

export function ElevatorSimulator() {
  const {
    currentFloor,
    displayFloor,
    selectedFloor,
    state,
    moveToFloor,
    getDirectionArrow,
    getStatusText,
    isMoving,
    doorsOpen,
  } = useElevator(0)

  const musicRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!musicRef.current) {
      musicRef.current = new Audio('/4.mp4')
      musicRef.current.loop = true
      musicRef.current.volume = 0.5
    }
  }, [])

  useEffect(() => {
    if (musicRef.current) {
      if (currentFloor === 3) {
        musicRef.current.pause()
      } else {
        musicRef.current.play().catch(() => {})
      }
    }
  }, [currentFloor])

  return (
    <div 
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1a1e26 0%, #0a0e16 100%)',
      }}
    >
      <div className="relative flex h-[90vh] w-full max-w-5xl items-stretch gap-6 p-4">
        
        {/* CABINE COM TREMOR: Mudamos para motion.div */}
        <motion.div 
          className="relative flex-1 overflow-hidden rounded-lg"
          style={{
            border: '4px solid #2a2e36',
            boxShadow: `inset 0 0 50px rgba(0,0,0,0.5), 0 0 30px rgba(0,0,0,0.8), 0 10px 40px rgba(0,0,0,0.6)`,
          }}
          // Se estiver movendo (isMoving), ele vibra. Se não, fica parado.
          animate={isMoving ? {
            y: [0, -1, 1, -1, 0], // Vibração vertical sutil
            x: [0, 0.5, -0.5, 0], // Vibração horizontal mínima
          } : { y: 0, x: 0 }}
          transition={isMoving ? {
            duration: 0.1,    // Velocidade da vibração
            repeat: Infinity, // Não para enquanto o elevador se move
            ease: "linear"
          } : { duration: 0.5 }}
        >
          <div className="absolute inset-0 rounded-md pointer-events-none z-30"
            style={{ border: '2px solid rgba(255,255,255,0.1)', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)' }}
          />
          <ElevatorCabin currentFloor={currentFloor} doorsOpen={doorsOpen} />
        </motion.div>

        <div className="w-32 flex-shrink-0">
          <ControlPanel
            displayFloor={displayFloor}
            selectedFloor={selectedFloor}
            currentFloor={currentFloor}
            isMoving={isMoving}
            directionArrow={getDirectionArrow()}
            statusText={getStatusText()}
            onFloorSelect={(floor) => {
              if (musicRef.current && floor !== 3) {
                musicRef.current.play().catch(e => console.log("Áudio liberado!"));
              }
              moveToFloor(floor);
            }}
          />
        </div>
      </div>

      <div className="absolute right-4 top-4 rounded-lg px-3 py-2 font-mono text-xs backdrop-blur-sm"
        style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}
      >
        Estado: <span style={{ color: '#00ff88' }}>{state}</span>
      </div>
    </div>
  )
}