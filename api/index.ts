import 'reflect-metadata'
import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getExpressApp } from '../server/src/serverless'

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  const app = await getExpressApp()
  const originalUrl = req.url || '/'

  // The vercel.json rewrite sends /api/:path* here with the remainder in
  // `path` (Vercel does not deploy the bracketed catch-all in git builds).
  const raw = req.query.path
  let path = Array.isArray(raw) ? raw[0] : raw || ''
  if (!path) path = '/'
  else if (!path.startsWith('/')) path = '/' + path

  req.url = path
  try {
    return await (app as any)(req, res)
  } finally {
    req.url = originalUrl
  }
}
