import http from 'http'
import https from 'https'
import url from 'url'

const OPENLIBRARY_API = 'https://openlibrary.org'

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Content-Type', 'application/json')

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200)
    res.end()
    return
  }

  // Handle API requests
  if (req.url.startsWith('/api/')) {
    const apiPath = req.url.replace('/api', '')
    const apiUrl = OPENLIBRARY_API + apiPath

    console.log(`📡 Proxying: ${apiUrl}`)

    https.get(apiUrl, (apiRes) => {
      let data = ''

      apiRes.on('data', (chunk) => {
        data += chunk
      })

      apiRes.on('end', () => {
        res.writeHead(200)
        res.end(data)
        console.log(`✅ Response sent`)
      })
    }).on('error', (error) => {
      console.error(`❌ Error: ${error.message}`)
      res.writeHead(500)
      res.end(JSON.stringify({ error: error.message }))
    })
  } else {
    res.writeHead(404)
    res.end(JSON.stringify({ error: 'Not found' }))
  }
})

const PORT = 5000
server.listen(PORT, () => {
  console.log(`🎉 API Server running on http://localhost:${PORT}`)
})