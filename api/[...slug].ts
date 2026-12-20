import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getExpressApp } from '../server/src/serverless'

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  const app = await getExpressApp()
  const originalUrl = req.url || '/'
  let path = originalUrl
  if (path.startsWith('/api')) path = path.slice(4) || '/'
  req.url = path
  try {
    return await (app as any)(req, res)
  } finally {
    req.url = originalUrl
  }
}
