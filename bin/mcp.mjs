#!/usr/bin/env node
// Read-only stdio transport. All filenames come from the packaged registry.
import { createInterface } from 'node:readline'
import { lookup, tools, version } from './library.mjs'
const protocols = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
function respond(id, data) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, ...data }) + '\n')
}
function error(id, code, message) {
  respond(id, { error: { code, message } })
}
function handle(line) {
  let request
  try {
    request = JSON.parse(line)
  } catch {
    return error(null, -32700, 'Parse error')
  }
  if (request?.jsonrpc !== '2.0' || typeof request.method !== 'string')
    return error(null, -32600, 'Invalid Request')
  const { id, method, params } = request
  if (id === undefined) return
  if (typeof id !== 'string' && !Number.isInteger(id)) return error(null, -32600, 'Invalid id')
  const ok = (result) => respond(id, { result })
  if (method === 'initialize')
    return ok({
      protocolVersion: protocols.includes(params?.protocolVersion)
        ? params.protocolVersion
        : protocols[0],
      capabilities: { tools: {} },
      serverInfo: { name: 'foldlight-ui', version },
    })
  if (method === 'ping') return ok({})
  if (method === 'tools/list') return ok({ tools })
  if (method !== 'tools/call') return error(id, -32601, 'Method not found')
  if (!tools.some((t) => t.name === params?.name)) return error(id, -32602, 'Unknown tool')
  const content = (text, isError = false) => ok({ content: [{ type: 'text', text }], isError })
  try {
    content(JSON.stringify(lookup(params.name, params.arguments)))
  } catch (e) {
    content(e.message, true)
  }
}
createInterface({ input: process.stdin, crlfDelay: Infinity }).on('line', handle)
