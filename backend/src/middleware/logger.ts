import type { FastifyRequest, FastifyReply } from 'fastify';

export async function loggerMiddleware(request: FastifyRequest, reply: FastifyReply) {
  const start = Date.now();

  reply.addHook('onSend', async () => {
    const duration = Date.now() - start;
    const log = {
      method: request.method,
      url: request.url,
      statusCode: reply.statusCode,
      duration: `${duration}ms`,
      userAgent: request.headers['user-agent'],
      ip: request.ip,
    };

    // Log based on status code
    if (reply.statusCode >= 500) {
      console.error('Server Error:', log);
    } else if (reply.statusCode >= 400) {
      console.warn('Client Error:', log);
    } else {
      console.log('Request:', log);
    }
  });
}
