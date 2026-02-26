import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  const secret = req.headers['x-api-key'];
  if (secret !== process.env.REVALIDATION_SECRET) return res.status(401).json({ message: 'Unauthorized' });
  const { path } = req.body;
  if (!path) return res.status(400).json({ message: 'Path required' });
  try {
    await res.revalidate(path);
    return res.json({ revalidated: true, path });
  } catch {
    return res.status(500).json({ message: 'Error revalidating' });
  }
}
