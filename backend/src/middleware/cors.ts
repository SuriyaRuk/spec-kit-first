import type { FastifyRequest, FastifyReply } from 'fastify';
import { env } from '../config/env.js';

export async function corsMiddleware(request: FastifyRequest, reply: FastifyReply) {
  reply.header('Access-Control-Allow-Origin', env.CORS_ORIGIN);
  reply.header('Access-Control-Allow-Credentials', 'true');
  reply.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  reply.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );

  if (request.method === 'OPTIONS') {
    reply.status(200).send();
  }
}
