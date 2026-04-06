// ============================================================
// CONFIGURAÇÃO DE MÍDIA DO ELEVADOR
// Evellyn, este arquivo está prontinho para os seus assets!
// ============================================================

// ----------------------------------------------------------
// MÍDIAS DOS ANDARES (Vídeos ou Imagens)
// ----------------------------------------------------------
export const floorMedia: Record<number, { src: string; type: 'video' | 'image' }> = {
  0: { src: '/T.webp', type: 'image' },
  1: { src: '/1.jpg', type: 'image' },
  2: { src: '/2.webp', type: 'image' },
  3: { src: '/3.mp4', type: 'video' },
}
// ----------------------------------------------------------
// NOMES DOS ANDARES (para o display)
// ----------------------------------------------------------
export const floorNames: Record<number, string> = {
  0: 'T',
  1: '1º', // Removi a palavra 'Andar'
  2: '2º', // Removi a palavra 'Andar'
  3: '3º', // Removi a palavra 'Andar'
}
// ----------------------------------------------------------
// MENSAGENS DE STATUS ESPECIAIS POR ANDAR
// ----------------------------------------------------------
export const floorMessages: Record<number, string> = {
  0: 'Bem-vindo',
  1: 'Corredor Leste',
  2: 'Corredor 237...', 
  3: 'CUIDADO!',
}

// ----------------------------------------------------------
// CONFIGURAÇÕES DE TEMPO (em milissegundos)
// ----------------------------------------------------------
export const elevatorConfig = {
  doorAnimationDuration: 1000,     // Duração da animação de abrir/fechar portas
  floorTravelTime: 2000,           // Tempo para viajar entre andares
  doorOpenWaitTime: 3000,          // Tempo que as portas ficam abertas
  intermediateStopTime: 500,       // Tempo de parada visual em andares intermediários
}

// ----------------------------------------------------------
// FUNÇÕES DE SOM (PLACEHOLDERS)
// ----------------------------------------------------------

export function playButtonSound(): void {
  console.log('[SOM] Botão pressionado')
}

export function playDoorSound(): void {
  console.log('[SOM] Portas movendo')
}

export function playFloorArrivalDing(): void {
  console.log('[SOM] Ding! Chegou no andar')
}

export function playPassageBeep(): void {
  console.log('[SOM] Beep - passando por andar')
}

export function handleFloorAmbience(floor: number): void {
  console.log(`[SOM] Iniciando ambiente do andar ${floor}`)
}

export function stopAmbience(): void {
  console.log('[SOM] Parando som ambiente')
}
