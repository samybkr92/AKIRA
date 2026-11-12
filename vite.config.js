import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** Serves /api/* in `npm run dev` with the same handler Vercel runs (server/api.js). */
function apiDev() {
  return {
    name: 'akira-api-dev',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res) => {
        try {
          const { handle } = await server.ssrLoadModule('/server/api.js')
          const chunks = []
          for await (const c of req) chunks.push(c)
          const body = chunks.length ? Buffer.concat(chunks) : undefined
          const headers = new Headers()
          for (const [k, v] of Object.entries(req.headers)) if (v !== undefined) headers.set(k, Array.isArray(v) ? v.join(', ') : v)
          const url = `http://${req.headers.host || 'localhost'}/api${req.url}`
          const response = await handle(new Request(url, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body }))
          res.statusCode = response.status
          response.headers.forEach((v, k) => res.setHeader(k, v))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (e) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'dev_server_error', message: e.message }))
        }
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Server-side secrets (DATABASE_URL, CHARGILY_SECRET_KEY…) for the dev API, from .env.local or the shell.
  const env = loadEnv(mode, process.cwd(), '')
  for (const k of ['DATABASE_URL', 'NEON_AUTH_BASE_URL', 'CHARGILY_SECRET_KEY', 'CHARGILY_API_BASE', 'APP_URL']) {
    if (env[k] && !process.env[k]) process.env[k] = env[k]
  }
  return {
    plugins: [react(), apiDev()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 3000,
      host: true
    }
  }
})
