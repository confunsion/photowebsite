import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const imagesDir = fileURLToPath(new URL('./public/images', import.meta.url))
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i
const SECTIONS = ['works', 'gallery']

function scanMedia() {
  const manifest: Record<string, string[]> = {}

  for (const section of SECTIONS) {
    const sectionDir = path.join(imagesDir, section)
    if (!fs.existsSync(sectionDir)) continue

    for (const entry of fs.readdirSync(sectionDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue

      const files = fs
        .readdirSync(path.join(sectionDir, entry.name))
        .filter((name) => IMAGE_EXT.test(name))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

      if (files.length) manifest[`${section}/${entry.name}`] = files
    }
  }

  return manifest
}

function mediaManifest(): Plugin {
  const virtualId = 'virtual:media'
  const resolvedId = '\0virtual:media'

  return {
    name: 'media-manifest',
    resolveId(id) {
      if (id === virtualId) return resolvedId
    },
    load(id) {
      if (id === resolvedId) return `export default ${JSON.stringify(scanMedia())}`
    },
    configureServer(server) {
      server.watcher.add(imagesDir)

      const refresh = (file: string) => {
        if (!file.startsWith(imagesDir)) return

        const mod = server.moduleGraph.getModuleById(resolvedId)
        if (mod) server.moduleGraph.invalidateModule(mod)

        server.ws.send({ type: 'full-reload' })
      }

      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
    },
  }
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/photowebsite/' : '/',
  plugins: [react(), mediaManifest()],
}))
