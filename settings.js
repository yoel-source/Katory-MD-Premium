import { watchFile, unwatchFile } from "fs"
import chalk from "chalk"
import { fileURLToPath } from "url"
import fs from "fs"

// 🔰 === CONFIGURACIÓN DEL PROPIETARIO === 🔰

global.owner = [
    ["573244642273", "✨ DuarteXV ✨", true],  // Creador Principal
    ["573235915041", "👥 Soporte", true],     // Soporte
    ["16503058299", "🔧 Developer", true]     // Developer
]

global.suittag = ["573244642273"] 
global.prems = []
global.mods = []

// 🤖 === CONFIGURACIÓN DEL BOT === 🤖

global.libreria = "⚡ Baileys Multi Device ⚡"
global.baileys = "🟢 v6.7.21"
global.vs = "🎯 v2.0.0"
global.nameqr = "🔷 Isagi Yoichi 🔷"
global.sessions = "💾 Session"
global.jadi = "IsagiBots"
global.makiJadibts = true

// 🎨 === IDENTIDAD DEL BOT === 🎨

global.botname = "⚽ Isagi Yoichi Bot"
global.textbot = "🎯 ¡Determinación absoluta en cada jugada!"
global.dev = "🔥 DuarteXV"
global.author = "👑 DuarteXV"
global.etiqueta = "⚽ Blue Lock"
global.currency = "🔵 Blue-Lock-Points"
global.emoji = "⚽"
global.banner = "https://files.catbox.moe/blue_lock_banner.png"
global.icono = "https://files.catbox.moe/isagi_icon.png"
global.catalogo = "https://files.catbox.moe/blue_lock_catalog.png"

// 🌐 === ENLACES Y REDES === 🌐

global.group = "https://chat.whatsapp.com/IsagiYoichiBot"
global.community = "https://whatsapp.com/channel/BlueLockCommunity"
global.channel = "https://whatsapp.com/channel/IsagiYoichiUpdates"
global.github = "https://github.com/DuarteXV/Isagi-Yoichi-Bot"
global.gmail = "duartexv.dev@gmail.com"
global.ch = {
    ch1: "120363421036863665@newsletter",
    updates: "IsagiYoichiUpdates@newsletter"
}

// 🛠️ === APIS Y SERVICIOS === 🛠️

global.APIs = {
    xyro: { url: "https://xyro.site", key: null },
    yupra: { url: "https://api.yupra.my.id", key: null },
    vreden: { url: "https://api.vreden.web.id", key: null },
    delirius: { url: "https://api.delirius.store", key: null },
    zenzxz: { url: "https://api.zenzxz.my.id", key: null },
    siputzx: { url: "https://api.siputzx.my.id", key: null },
    blueLock: { url: "https://api.bluelock.dev", key: "duartexv" }
}

// 💎 === SISTEMA ECONÓMICO BLUE LOCK === 💎

global.economy = {
    currency: "🔵 Blue-Lock-Points",
    symbol: "⚽",
    rate: 1.0,
    maxPoints: 1000000
}

// 🎭 === TEMAS Y PERSONALIZACIÓN === 🎭

global.theme = {
    primary: "🔵 Azul Blue Lock",
    secondary: "⚪ Blanco",
    accent: "🎯 Naranja Determinação"
}

// 📊 === ESTADÍSTICAS === 📊

global.stats = {
    totalUsers: 0,
    totalGroups: 0,
    totalPoints: 0,
    startTime: new Date()
}

// 🔄 === SISTEMA DE ACTUALIZACIÓN === 🔄

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
    unwatchFile(file)
    console.log(chalk.blueBright("🔄 Actualizando configuración de Isagi Yoichi..."))
    import(`${file}?update=${Date.now()}`)
})

// 🎉 === MENSAJE DE INICIO === 🎉

console.log(chalk.blueBright(`
╔══════════════════════════════╗
║      ⚽ ISAGI YOICHI BOT     ║
║    🔵 Blue-Lock-Points      ║
║      👑 Creador: DuarteXV    ║
║     📞 Soporte: +573244642273║
╚══════════════════════════════╝
`))