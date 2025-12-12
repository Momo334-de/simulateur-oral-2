import NodeCache from 'node-cache';
import { Request, Response, NextFunction } from 'express';

const cache = new NodeCache({ stdTTL: 300, checkperiod: 60 });

export interface CachedRequest extends Request {
  cacheKey?: string;
  fromCache?: boolean;
}

export function generateCacheKey(req: Request): string {
  return `${req.method}:${req.originalUrl}:${JSON.stringify(req.body || {})}`;
}

export function cacheMiddleware(req: CachedRequest, res: Response, next: NextFunction) {
  const cacheKey = generateCacheKey(req);
  const cachedResponse = cache.get(cacheKey);

  if (cachedResponse) {
    req.fromCache = true;
    return res.json(cachedResponse);
  }

  req.cacheKey = cacheKey;

  const originalJson = res.json.bind(res);
  res.json = function (data: any) {
    if (req.cacheKey && res.statusCode >= 200 && res.statusCode < 300) {
      cache.set(req.cacheKey, data);
    }
    return originalJson(data);
  };

  next();
}

export function clearCache() {
  cache.flushAll();
}

export function getCacheStats() {
  return cache.getStats();
}
