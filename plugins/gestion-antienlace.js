// REGEX para detectar enlaces (http(s), www, .com, .net, .org, .gg, etc.)
const linkRegex = /(https?:\/\/\S+|www\.\S+|\b[\w\d\-.]+\.(com|net|org|gg|me|xyz|info|io|edu|gov|biz|dev|shop|live|tv|site|online|app|club|link|store|media|cloud|fun|pro|vip|icu|space|top|studio|center|agency|name|today|solutions|website|social|group|chat|capital|cool|company|news|press|network|world|help|works|plus|run|systems|zone|tools|tube|team|one|page|games|design|direct|center|events|market|partners|school|services|show|support|technology|tips|trade|ventures|wiki|works|click|email|expert|global|life|money|photo|pics|rocks|tech|web|xyz|io|ai|co|in|to|us|uk|ca|au|de|fr|es|it|jp|ru|br|za|nl|se|no|fi|dk|pl|gr|cz|sk|tr|ro|hu|lt|lv|ee|bg|hr|si|rs|ua|by|md|az|ge|am|kz|kg|uz|tm|tj|mn|kr|cn|tw|hk|mo|vn|th|my|sg|ph|id|lk|bd|np|pk|af|ir|iq|sy|jo|lb|il|ps|eg|ma|dz|tn|ly|sd|et|ss|so|dj|er|ke|tz|ug|rw|bi|mw|zm|zm|mg|zw|ao|cm|cv|cf|td|ne|ng|sn|gm|gw|mr|ml|bf|sl|lr|ci|gh|tg|bj|ng|za|mz|sw|na|bw|ls|sz|km|sc|mu|yt|re|pm|bl|mf|gp|mq|gf|sr|cw|aw|sx|bq|vg|ai|ms|bm|tc|ky|jm|bs|bb|lc|vc|gd|dm|ag|kn|vi|pr|do|ht|cu|bs|us|ca|mx|gt|bz|sv|hn|ni|cr|pa|co|ec|pe|bo|py|uy|ar|cl|br|gy|sr|gf|fk)\b)/gi

const handler = async (m, { conn, usedPrefix, command, args, isAdmin, isOwner }) => {
  const chat = global.db.data.chats[m.chat]
  // Estado por defecto: activado si no existe - visión de juego perfecta
  let isAntiLink = chat?.antienlace ?? true

  // Comando para activar/desactivar antienlace (solo admins/owner)
  if (['antienlace', 'antilink'].includes(command)) {
    if (!(isAdmin || isOwner)) {
      return conn.reply(m.chat, '❌ *Falta técnica*: Solo administradores pueden modificar esta función', m)
    }
    
    const action = args[0]?.toLowerCase()
    
    if (action === 'on' || action === 'enable') {
      if (isAntiLink) return conn.reply(m.chat, '⚡ *Ya estaba activado* - Visión periférica detectó el estado actual', m)
      chat.antienlace = true
      return conn.reply(m.chat, '✅ *Antienlace activado* - Defensa impenetrable activada en el grupo', m)
    } 
    
    if (action === 'off' || action === 'disable') {
      if (!isAntiLink) return conn.reply(m.chat, '🔓 *Ya estaba desactivado* - Portería abierta pero sin peligro', m)
      chat.antienlace = false
      return conn.reply(m.chat, '🔄 *Antienlace desactivado* - Modo ataque activado, enlaces permitidos', m)
    }
    
    // Mostrar estado actual con estilo Isagi
    const status = isAntiLink ? '🛡️ *DEFENSA ACTIVA*' : '⚽ *ATAQUE PERMITIDO*'
    return conn.reply(m.chat, `
🎯 *SISTEMA ANTILINK - MODO ISAGI*

${status}

*Comandos disponibles:*
▢ ${usedPrefix + command} on » Activar defensa
▢ ${usedPrefix + command} off » Desactivar sistema

*Filosofía:* "Eliminar enlaces no deseados con precisión quirúrgica"
    `.trim(), m)
  }
}

// Detección de enlaces con precisión de Isagi
export async function detectLink(conn, m) {
  const chat = global.db.data.chats[m.chat]
  const isAntiLink = chat?.antienlace ?? true

  // Si no está activado o es admin/owner, ignorar
  if (!isAntiLink || (m.isGroup && (m.isAdmin || m.isOwner))) return

  // Patrón de enlaces mejorado - visión completa del campo
  const linkRegex = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)/gi

  if (linkRegex.test(m.text)) {
    // Reacción inmediata - contraataque veloz
    await conn.sendMessage(m.chat, { 
      text: '❌ *Enlace detectado* - Mi visión predice cada movimiento\n¡Eliminando amenaza!' 
    }, { quoted: m })
    
    // Eliminación precisa - gol decisivo
    await conn.sendMessage(m.chat, { delete: m.key })
  }
}

handler.help = ['antienlace', 'antilink']
handler.tags = ['group']
handler.command = ['antienlace', 'antilink']
handler.group = true

export default handler