import express from 'express'
import expressWs from 'express-ws'
import { setupWSConnection } from 'y-websocket/bin/utils.js'

const { app } = expressWs(express())
const port = process.env.PORT || 3333

app.use(express.json())

app.get('/', (_, res) => {
  res.json({ hello: 'world' })
})

// Yjs collaboration endpoint
app.ws('/collaboration/:document', (ws, req) => {
  const docName = req.params.document
  console.log(`📝 New connection for document: ${docName}`)
  setupWSConnection(ws, req, { docName })
})

app.listen(port, () => {
  console.log(`✅ Yjs WebSocket server running on ws://localhost:${port}`)
})
