import fs from 'fs'
import { join } from 'path'

// Función para obtener configuración del bot - visión táctica completa
function getBotConfig(conn) {
  let nombreBot = typeof botname !== 'undefined' ? botname : 'Yotsuba Nakano'
  let bannerFinal = 'https://qu.ax/zRNgk.jpg'

  const botActual = conn.user?.jid?.split('@')[0]?.replace(/\D/g, '')
  const configPath = join('./JadiBots', botActual || '', 'config.json')
  
  // Lectura precisa como el pase de Isagi
  if (botActual && fs.existsSync(configPath)) {
    try {
      const config = JSON.parse(fs.readFileSync(configPath))
      if (config.name) nombreBot = config.name
      if (config.banner) bannerFinal = config.banner
    } catch (e) {
      // Silencio táctico - sin errores visibles
    }
  }
  return { nombreBot, bannerFinal }
}

// SISTEMA DE DESPEDIDA - DEFENSA PERFECTA
export async function sendBye(conn, m) {
  const chat = global.db.data.chats[m.chat]
  if (!chat) return
  
  // Activación por defecto - filosofía ofensiva
  const isByeEnabled = chat.bye !== undefined ? chat.bye : true
  if (!isByeEnabled) return

  const taguser = '@' + m.sender.split('@')[0]
  const { nombreBot, bannerFinal } = getBotConfig(conn)
  const devby = `${nombreBot} - Sistema Defensivo`

  const despedida = 
`⚽ *PARTIDA FINALIZADA*

🎯 ${taguser} ha abandonado el campo

💫 *Análisis táctico:*
▸ Jugador retirado del encuentro
▸ Esperamos tu regreso para el próximo partido
▸ Mientras tanto, entrena tu visión de juego

> Usa *${usedPrefix}help* para ver mis movimientos disponibles`

  // Gol de despedida perfecto
  await conn.sendMessage(m.chat, {
    text: despedida,
    contextInfo: {
      mentionedJid: [m.sender],
      externalAdReply: {
        title: devby,
        body: 'Sistema de despedida - Modo Isagi',
        sourceUrl: 'https://whatsapp.com/',
        mediaType: 1,
        renderLargerThumbnail: true,
        thumbnailUrl: bannerFinal
      }
    }
  })
}

// COMANDO PRINCIPAL - CONTROL TÁCTICO
const handler = async (m, { conn, command, args, usedPrefix, isAdmin, isOwner }) => {
  
  // MODO PRUEBA - ENTRENAMIENTO DE VISIÓN
  if (command === 'testbye') {
    const taguser = '@' + m.sender.split('@')[0]
    const { nombreBot, bannerFinal } = getBotConfig(conn)
    const devby = `${nombreBot} - Entrenamiento Táctico`

    const testMsg = 
`🎯 *SIMULACIÓN DE DESPEDIDA*

🌟 ${taguser} está probando el sistema defensivo

⚽ *Resultado del análisis:*
▸ Mensaje de despedida: ✅ OPERATIVO
▸ Sistema de detección: ✅ ACTIVADO
▸ Precisión Isagi: ✅ MÁXIMA

> Prueba completada - Todo en orden capitán`

    await conn.sendMessage(m.chat, {
      text: testMsg,
      contextInfo: {
        mentionedJid: [m.sender],
        externalAdReply: {
          title: devby,
          body: 'Prueba de sistema - Visión periférica',
          sourceUrl: 'https://whatsapp.com/',
          mediaType: 1,
          renderLargerThumbnail: true,
          thumbnailUrl: bannerFinal
        }
      }
    })
    return
  }

  // SOLO ESTRATEGAS (ADMINS) PUEDEN MODIFICAR
  if (!(isAdmin || isOwner)) {
    return conn.reply(m.chat, 
`❌ *FALTA AUTORIZACIÓN*

Solo los estrategas del equipo pueden modificar esta función.

🎯 *Requisito:* Rol de administrador
⚽ *Tu movimiento:* Denegado

> Desarrolla tu visión de juego primero, novato.`,
      m
    )
  }

  const chat = global.db.data.chats[m.chat]
  if (!chat) return
  
  let isByeEnabled = chat.bye !== undefined ? chat.bye : true
  const action = args[0]?.toLowerCase()

  // ACTIVAR SISTEMA DEFENSIVO
  if (action === 'on' || action === 'enable') {
    if (isByeEnabled) {
      return conn.reply(m.chat, 
`🛡️ *DEFENSA ACTIVA*

El sistema de despedida ya está operativo.

🎯 *Estado actual:* Defensa máxima
⚽ *Estrategia:* Detección automática activada

> No necesitas reforzar lo que ya es perfecto.`,
        m
      )
    }
    chat.bye = true
    return conn.reply(m.chat,
`✅ *SISTEMA ACTIVADO*

Defensa de despedidas ahora operativa.

🎯 *Nueva estrategia:*
▸ Detección automática: ACTIVADA
▸ Mensajes personalizados: EN MARCHA
▸ Precisión Isagi: MÁXIMA

⚽ *Filosofía:* "Cada salida merece un gol de despedida"`,
      m
    )
  }

  // DESACTIVAR SISTEMA
  if (action === 'off' || action === 'disable') {
    if (!isByeEnabled) {
      return conn.reply(m.chat,
`🔓 *DEFENSA RELAJADA*

El sistema de despedida ya estaba inactivo.

🎯 *Estado actual:* Modo ataque puro
⚽ *Estrategia:* Sin mensajes automáticos

> La portería está abierta, pero no hay peligro.`,
        m
      )
    }
    chat.bye = false
    return conn.reply(m.chat,
`🔄 *SISTEMA DESACTIVADO*

Defensa de despedidas ahora inactiva.

🎯 *Nueva estrategia:*
▸ Detección automática: DESACTIVADA
▸ Mensajes personalizados: PAUSADOS
▸ Modo actual: Ataque continuo

⚽ *Filosofía:* "A veces, el silencio es la mejor despedida"`,
      m
    )
  }

  // ESTADO ACTUAL - VISIÓN COMPLETA
  const status = isByeEnabled ? '🛡️ *DEFENSA ACTIVA*' : '⚽ *MODO ATAQUE*'
  return conn.reply(m.chat,
`🎯 *SISTEMA DE DESPEDIDA - MODO ISAGI*

${status}

*Comandos disponibles:*
▢ ${usedPrefix + command} on » Activar defensa automática
▢ ${usedPrefix + command} off » Desactivar sistema
▢ ${usedPrefix}testbye » Probar mensaje de despedida

*Estrategia actual:*
${isByeEnabled ? 
'▸ Detección automática: ✅ ACTIVADA\n▸ Mensajes: ✅ EN MARCHA\n▸ Precisión: ✅ MÁXIMA' : 
'▸ Detección automática: ❌ INACTIVA\n▸ Mensajes: ❌ PAUSADOS\n▸ Modo: ⚽ ATAQUE PURO'}

⚽ *Filosofía:* "Cada movimiento debe ser calculado con precisión quirúrgica"`,
    m
  )
}

handler.help = ['bye', 'testbye']
handler.tags = ['group']
handler.command = ['bye', 'testbye']
handler.group = true

export default handler