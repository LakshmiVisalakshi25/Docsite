import type { NextApiRequest, NextApiResponse } from 'next';
import { getAllDocsForSearch } from '../../lib/docs';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.json(getAllDocsForSearch());
}
