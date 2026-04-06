'use client'

import { useState, useCallback, useRef } from 'react'
import {
  elevatorConfig,
  playButtonSound,
  playDoorSound,
  playFloorArrivalDing,
  playPassageBeep,
  handleFloorAmbience,
  stopAmbience,
} from '@/lib/elevator-config'

// Estados do AFD (Automato Finito Deterministico)
export type ElevatorState = 
  | 'PARADO_ABERTO'
  | 'PARADO_FECHADO'
  | 'MOVENDO_SUBINDO'
  | 'MOVENDO_DESCENDO'

export function useElevator(initialFloor: number = 0) {
  const [currentFloor, setCurrentFloor] = useState(initialFloor)
  const [targetFloor, setTargetFloor] = useState<number | null>(null)
  const [state, setState] = useState<ElevatorState>('PARADO_ABERTO')
  const [displayFloor, setDisplayFloor] = useState(initialFloor)
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null)
  
  const isMovingRef = useRef(false)

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const moveToFloor = useCallback(async (floor: number) => {
    if (isMovingRef.current || floor === currentFloor) return
    if (floor < 0 || floor > 3) return

    isMovingRef.current = true
    setSelectedFloor(floor)
    setTargetFloor(floor)
    
    // TODO: Evellyn, playButtonSound e chamado aqui
    playButtonSound()

    // 1. Fechar portas (se abertas)
    if (state === 'PARADO_ABERTO') {
      setState('PARADO_FECHADO')
      // TODO: Evellyn, playDoorSound e chamado aqui
      playDoorSound()
      stopAmbience()
      await sleep(elevatorConfig.doorAnimationDuration)
    }

    // 2. Determinar direcao
    const direction = floor > currentFloor ? 1 : -1
    const newState: ElevatorState = direction > 0 ? 'MOVENDO_SUBINDO' : 'MOVENDO_DESCENDO'
    setState(newState)

    // 3. Mover atraves dos andares intermediarios
    let current = currentFloor
    while (current !== floor) {
      await sleep(elevatorConfig.floorTravelTime)
      current += direction
      setDisplayFloor(current)
      
      if (current !== floor) {
        // TODO: Evellyn, playPassageBeep e chamado aqui
        playPassageBeep()
        await sleep(elevatorConfig.intermediateStopTime)
      }
    }

    // 4. Chegou no andar de destino
    setCurrentFloor(floor)
    setState('PARADO_FECHADO')
    // TODO: Evellyn, playFloorArrivalDing e chamado aqui
    playFloorArrivalDing()

    // 5. Abrir portas
    await sleep(300)
    // TODO: Evellyn, playDoorSound e chamado aqui
    playDoorSound()
    setState('PARADO_ABERTO')
    
    // TODO: Evellyn, handleFloorAmbience e chamado aqui
    handleFloorAmbience(floor)

    setTargetFloor(null)
    setSelectedFloor(null)
    isMovingRef.current = false
  }, [currentFloor, state])

  const getDirectionArrow = useCallback((): string => {
    if (state === 'MOVENDO_SUBINDO') return '▲'
    if (state === 'MOVENDO_DESCENDO') return '▼'
    return ''
  }, [state])

  const getStatusText = useCallback((): string => {
    switch (state) {
      case 'PARADO_ABERTO':
        return 'Portas Abertas'
      case 'PARADO_FECHADO':
        return 'Portas Fechadas'
      case 'MOVENDO_SUBINDO':
        return 'Subindo'
      case 'MOVENDO_DESCENDO':
        return 'Descendo'
      default:
        return 'Aguardando'
    }
  }, [state])

  return {
    currentFloor,
    displayFloor,
    targetFloor,
    state,
    selectedFloor,
    moveToFloor,
    getDirectionArrow,
    getStatusText,
    isMoving: state === 'MOVENDO_SUBINDO' || state === 'MOVENDO_DESCENDO',
    doorsOpen: state === 'PARADO_ABERTO',
  }
}
