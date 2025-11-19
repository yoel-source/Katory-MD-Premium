import fs from 'fs'
import path from 'path'

const handler = async (m, { conn, usedPrefix, command, args, isOwner, isAdmin }) => {
  // Sistema de control táctico - Visión Isagi
  const primaryBot = global.db.data.chats[m.chat].primaryBot
  if (primaryBot && conn.user.jid !== primaryBot) throw !1
  
  const chat = global.db.data.chats[m.chat]
  let type = command.toLowerCase()
  
  // Análisis del estado actual - visión periférica activada
  let isEnable = (chat[type] !== undefined)
    ? chat[type]
    : (type === 'detect' ? true : false)

  // VERIFICACIÓN DE AUTORIZACIÓN - SOLO ESTRATEGAS
  const requiresAdmin = ['welcome', 'bienvenida', 'modoadmin', 'onlyadmin', 'antilink', 'antienlace'].includes(type)
  const requiresGroup = type === 'detect' && m.isGroup
  
  if ((requiresAdmin && m.isGroup && !(isAdmin || isOwner)) || 
      (type === 'detect' && !m.isGroup && !isOwner)) {
    
    const failType = requiresAdmin ? 'admin' : 'group'
    global.dfail(failType, m, conn)
    
    // Mensaje táctico de rechazo
    await conn.reply(m.chat, 
`❌ *MOVIMIENTO BLOQUEADO*

🎯 ${m.isGroup ? 'Solo estrategas (admins)' : 'Solo el capitán (owner)'} pueden modificar *${type}*

⚽ *Tu rol actual:* ${m.isGroup ? (isAdmin ? 'Estratega' : 'Jugador de campo') : 'Visitante'}
▸ Acción: Denegada
▸ Motivo: Falta de autorización

> Desarrolla tu visión de juego primero.`,
      m
    )
    throw false
  }

  // EJECUCIÓN DE ESTRATEGIA - DECISIÓN RÁPIDA
  if (args[0] === 'on' || args[0] === 'enable') {
    if (isEnable) {
      return conn.reply(m.chat,
`🛡️ *DEFENSA ACTIVA*

La función *${type}* ya estaba operativa.

🎯 *Estado actual:* Máxima eficiencia
⚽ *Estrategia:* ${getStrategyDescription(type, true)}

> No necesitas reforzar lo que ya es perfecto.`,
        m
      )
    }
    isEnable = true
  } else if (args[0] === 'off' || args[0] === 'disable') {
    if (!isEnable) {
      return conn.reply(m.chat,
`🔓 *SISTEMA RELAJADO*

La función *${type}* ya estaba inactiva.

🎯 *Estado actual:* Modo básico
⚽ *Estrategia:* ${getStrategyDescription(type, false)}

> La portería está abierta, pero no hay peligro.`,
        m
      )
    }
    isEnable = false
  } else {
    // VISIÓN COMPLETA - ESTADO ACTUAL
    const status = isEnable ? '🛡️ *DEFENSA ACTIVA*' : '⚽ *MODO ATAQUE*'
    return conn.reply(m.chat,
`🎯 *SISTEMA ${type.toUpperCase()} - MODO ISAGI*

${status}

*Comandos disponibles:*
▢ ${usedPrefix + command} on » Activar sistema
▢ ${usedPrefix + command} off » Desactivar función

*Estrategia actual:*
${getStrategyDescription(type, isEnable)}

*Filosofía:* "${getPhilosophy(type)}"`,
      m
    )
  }

  // APLICACIÓN DE LA ESTRATEGIA
  chat[type] = isEnable
  
  // CONFIRMACÓN DEL MOVIMIENTO
  await conn.reply(m.chat,
`✅ *${isEnable ? 'SISTEMA ACTIVADO' : 'SISTEMA DESACTIVADO'}*

Función *${type}* ${isEnable ? 'activada' : 'desactivada'} con éxito.

🎯 *Nueva configuración:*
${getStrategyDescription(type, isEnable)}

⚽ *Resultado:* Movimiento ejecutado con precisión quirúrgica`,
    m
  )
}

// FUNCIONES DE APOYO - VISIÓN ESTRATÉGICA
function getStrategyDescription(type, enabled) {
  const strategies = {
    welcome: enabled ? 
      '▸ Mensajes de bienvenida: ✅ ACTIVOS\n▸ Detección de nuevos miembros: ✅ OPERATIVA\n▸ Personalización: ✅ DISPONIBLE' :
      '▸ Mensajes de bienvenida: ❌ INACTIVOS\n▸ Detección de nuevos miembros: ❌ PAUSADA',
    
    bienvenida: enabled ?
      '▸ Saludos automáticos: ✅ EN MARCHA\n▸ Integración de nuevos: ✅ ACTIVA\n▸ Ambiente cálido: ✅ GARANTIZADO' :
      '▸ Saludos automáticos: ❌ DETENIDOS\n▸ Integración: ❌ MANUAL',
    
    modoadmin: enabled ?
      '▸ Comandos restringidos: ✅ SOLO ADMINS\n▸ Orden en el grupo: ✅ MÁXIMO\n▸ Control: ✅ TOTAL' :
      '▸ Comandos restringidos: ❌ TODOS\n▸ Modo: ⚽ LIBRE',
    
    onlyadmin: enabled ?
      '▸ Privilegios: ✅ SOLO ESTRATEGAS\n▸ Protección: ✅ ACTIVADA\n▸ Jerarquía: ✅ ESTABLECIDA' :
      '▸ Privilegios: ❌ COMPARTIDOS\n▸ Modo: 🔓 DEMOCRÁTICO',
    
    antilink: enabled ?
      '▸ Detección de enlaces: ✅ ALTA\n▸ Eliminación automática: ✅ ACTIVA\n▸ Defensa: ✅ MÁXIMA' :
      '▸ Detección de enlaces: ❌ INACTIVA\n▸ Modo: 🔓 PERMISIVO',
    
    antienlace: enabled ?
      '▸ Protección anti-enlaces: ✅ OPERATIVA\n▸ Respuesta rápida: ✅ INSTANTÁNEA\n▸ Precisión: ✅ 100%' :
      '▸ Protección anti-enlaces: ❌ DESACTIVADA',
    
    detect: enabled ?
      '▸ Sistema de alertas: ✅ ACTIVADO\n▸ Detección de eventos: ✅ SENSIBLE\n▸ Notificaciones: ✅ INMEDIATAS' :
      '▸ Sistema de alertas: ❌ SILENCIADO\n▸ Modo: 🔕 DISCRETO',
    
    alertas: enabled ?
      '▸ Alertas inteligentes: ✅ EN FUNCIONAMIENTO\n▸ Monitoreo: ✅ CONSTANTE\n▸ Respuesta: ✅ AUTOMÁTICA' :
      '▸ Alertas inteligentes: ❌ PAUSADAS'
  }
  
  return strategies[type] || '▸ Configuración personalizada aplicada'
}

function getPhilosophy(type) {
  const philosophies = {
    welcome: "Cada nuevo jugador merece una bienvenida perfecta",
    bienvenida: "La integración es el primer paso hacia la victoria",
    modoadmin: "El orden táctico comienza con una jerarquía clara",
    onlyadmin: "Solo los estrategas deben tomar decisiones cruciales",
    antilink: "Un campo limpio es un campo ganador",
    antienlace: "La defensa perfecta previene todas las amenazas",
    detect: "La visión lo es todo - detecta cada movimiento",
    alertas: "Una alerta a tiempo puede cambiar el partido"
  }
  
  return philosophies[type] || "Cada movimiento debe ser calculado con precisión quirúrgica"
}

handler.help = ['welcome', 'bienvenida', 'modoadmin', 'onlyadmin', 'antilink', 'antienlace', 'detect', 'alertas']
handler.tags = ['nable']
handler.command = ['welcome', 'bienvenida', 'modoadmin', 'onlyadmin', 'antilink', 'antienlace', 'detect', 'alertas']
handler.group = true

export default handler