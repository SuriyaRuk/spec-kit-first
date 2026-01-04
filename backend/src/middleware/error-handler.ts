import type { FastifyError, FastifyRequest, FastifyReply } from 'fastify';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';

export async function errorHandler(
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply
) {
  // Log error for debugging
  console.error('Error:', {
    message: error.message,
    stack: error.stack,
    url: request.url,
    method: request.method,
  });

  // Zod validation errors
  if (error instanceof ZodError) {
    return reply.status(400).send({
      error: 'ValidationError',
      message: 'Invalid request data',
      details: error.errors,
    });
  }

  // Prisma errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    // Unique constraint violation
    if (error.code === 'P2002') {
      return reply.status(409).send({
        error: 'ConflictError',
        message: 'Resource already exists',
        details: error.meta,
      });
    }
    // Record not found
    if (error.code === 'P2025') {
      return reply.status(404).send({
        error: 'NotFoundError',
        message: 'Resource not found',
      });
    }
  }

  // Fastify validation errors
  if (error.validation) {
    return reply.status(400).send({
      error: 'ValidationError',
      message: error.message,
      details: error.validation,
    });
  }

  // Authentication errors
  if (error.statusCode === 401) {
    return reply.status(401).send({
      error: 'UnauthorizedError',
      message: error.message || 'Authentication required',
    });
  }

  // Authorization errors
  if (error.statusCode === 403) {
    return reply.status(403).send({
      error: 'ForbiddenError',
      message: error.message || 'Insufficient permissions',
    });
  }

  // Not found errors
  if (error.statusCode === 404) {
    return reply.status(404).send({
      error: 'NotFoundError',
      message: error.message || 'Resource not found',
    });
  }

  // Default server error
  return reply.status(error.statusCode || 500).send({
    error: 'InternalServerError',
    message: error.message || 'An unexpected error occurred',
  });
}
