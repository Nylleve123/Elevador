'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { floorNames, floorMessages } from '@/lib/elevator-config'

interface ControlPanelProps {
  displayFloor: number
  selectedFloor: number | null
  currentFloor: number
  isMoving: boolean
  directionArrow: string
  statusText: string
  onFloorSelect: (floor: number) => void
}

export function ControlPanel({
  displayFloor,
  selectedFloor,
  currentFloor,
  isMoving,
  directionArrow,
  statusText,
  onFloorSelect,
}: ControlPanelProps) {
  const floors = [3, 2, 1, 0]
  const [pressedButton, setPressedButton] = useState<number | null>(null)

  const handleButtonPress = (floor: number) => {
    if (isMoving) return
    setPressedButton(floor)
    onFloorSelect(floor)
    setTimeout(() => setPressedButton(null), 200)
  }

  return (
    <div 
      className="relative flex h-full flex-col rounded-lg p-4 shadow-2xl"
      style={{
        background: `
          repeating-linear-gradient(
            180deg,
            transparent,
            transparent 2px,
            rgba(255,255,255,0.03) 2px,
            rgba(255,255,255,0.03) 4px
          ),
          linear-gradient(
            135deg,
            #3a3f47 0%,
            #4a5058 25%,
            #5a6068 50%,
            #4a5058 75%,
            #3a3f47 100%
          )
        `,
        boxShadow: `
          inset 2px 2px 10px rgba(255,255,255,0.1),
          inset -2px -2px 10px rgba(0,0,0,0.3),
          4px 4px 20px rgba(0,0,0,0.5),
          -2px -2px 10px rgba(255,255,255,0.05)
        `,
        border: '2px solid #2a2e36',
      }}
    >
      {/* Parafusos decorativos */}
      <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-inner" />
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-inner" />
      <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-inner" />
      <div className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-inner" />

      {/* Display LED - Ajustado para mostrar NOMES e MENSAGENS */}
      <div 
        className="mb-6 rounded-lg p-4 min-h-[100px] flex items-center justify-center"
        style={{
          background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)',
          boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.1)',
          border: '1px solid #333',
        }}
      >
        <div className="flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <motion.span
              key={displayFloor}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-mono text-3xl font-bold text-center"
              style={{
                color: '#00ff88',
                textShadow: '0 0 10px #00ff88, 0 0 20px #00ff88',
              }}
            >
              {/* MOSTRA O NOME DO ANDAR (EX: TÉRREO) */}
              {floorNames[displayFloor] || displayFloor}
            </motion.span>
            {directionArrow && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute -right-8 text-xl"
                style={{
                  color: '#ffaa00',
                  textShadow: '0 0 8px #ffaa00',
                }}
              >
                {directionArrow}
              </motion.span>
            )}
          </div>
          
          <motion.div
            key={displayFloor}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 text-center font-mono text-[10px] uppercase leading-tight"
            style={{
              color: '#00ff88',
              textShadow: '0 0 5px #00ff88',
            }}
          >
            {/* MOSTRA A MENSAGEM DO ANDAR (EX: BEM-VINDO AO HOTEL) */}
            {floorMessages[displayFloor] || statusText}
          </motion.div>
        </div>
      </div>

      <div className="mb-3 text-center text-xs uppercase tracking-widest text-white/50">
        Andares
      </div>

      {/* Botões de andar ajustados */}
      <div className="flex flex-col items-center gap-4">
        {floors.map((floor) => {
          const isSelected = selectedFloor === floor
          const isCurrent = currentFloor === floor && !isMoving
          const isPressed = pressedButton === floor
          const isActive = isSelected || isCurrent

          return (
            <motion.button
              key={floor}
              onClick={() => handleButtonPress(floor)}
              disabled={isMoving}
              animate={{
                scale: isPressed ? 0.92 : 1,
                y: isPressed ? 2 : 0,
              }}
              className="relative flex h-14 w-14 items-center justify-center rounded-full font-mono text-xl font-bold transition-colors duration-300"
              style={{
                background: isActive
                  ? 'linear-gradient(145deg, #00cc6a 0%, #00ff88 50%, #00cc6a 100%)'
                  : 'linear-gradient(145deg, #5a6068 0%, #4a5058 50%, #3a3f47 100%)',
                boxShadow: isActive ? '0 0 20px rgba(0,255,136,0.6)' : '3px 3px 8px rgba(0,0,0,0.5)',
                border: '2px solid #2a2e36',
                color: isActive ? '#000' : '#fff',
                opacity: isMoving && !isActive ? 0.5 : 1,
              }}
            >
              {/* MOSTRA O NOME ENCURTADO SE FOR TÉRREO, SENÃO O NÚMERO */}
              {floor === 0 ? 'T' : floor}
              
              {isActive && (
                <motion.div
                  className="absolute -inset-2 rounded-full border-2 border-[#00ff88]/50"
                  animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      <div className="my-4 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      {/* Botões de emergência */}
      <div className="flex justify-center gap-3">
        <div className="h-8 w-8 rounded-full bg-red-600 border-2 border-red-800 shadow-lg cursor-pointer" />
        <div className="h-8 w-8 rounded-full bg-yellow-500 border-2 border-yellow-700 shadow-lg cursor-pointer" />
      </div>
    </div>
  )
}