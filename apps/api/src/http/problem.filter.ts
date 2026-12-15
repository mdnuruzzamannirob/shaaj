import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import { getRequestId } from './request-id';

const problems = new Map<number, [string, string]>([
  [400, ['BAD_REQUEST', 'Invalid request']],
  [401, ['UNAUTHENTICATED', 'Authentication required']],
  [403, ['FORBIDDEN', 'Access denied']],
  [404, ['NOT_FOUND', 'Resource not found']],
  [409, ['CONFLICT', 'Request conflict']],
  [413, ['CONTENT_TOO_LARGE', 'Request body too large']],
  [415, ['UNSUPPORTED_MEDIA_TYPE', 'Unsupported media type']],
  [422, ['VALIDATION_FAILED', 'Request validation failed']],
  [429, ['TOO_MANY_REQUESTS', 'Too many requests']],
  [500, ['INTERNAL_ERROR', 'Internal server error']],
  [503, ['SERVICE_UNAVAILABLE', 'Service unavailable']],
]);

function problemStatus(exception: unknown): number {
  let status: unknown;
  if (exception instanceof HttpException) {
    status = exception.getStatus();
  } else if (exception instanceof Error && 'statusCode' in exception) {
    // Express body-parser errors carry a statusCode, but their messages may include input.
    status = exception.statusCode;
  }

  return typeof status === 'number' &&
    Number.isInteger(status) &&
    status >= 400 &&
    status < 600
    ? status
    : 500;
}

@Catch()
export class ProblemFilter implements ExceptionFilter {
  private readonly logger = new Logger(ProblemFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    if (response.headersSent) {
      response.end();
      return;
    }

    const requestId = getRequestId(response);
    const status = problemStatus(exception);
    const [code, title] =
      problems.get(status) ??
      (status < 500
        ? ['REQUEST_FAILED', 'Request failed']
        : ['SERVER_ERROR', 'Server error']);

    if (status >= 500) {
      this.logger.error(`HTTP ${status} ${code} requestId=${requestId}`);
    }

    response
      .status(status)
      .set('Cache-Control', 'no-store')
      .type('application/problem+json')
      .json({
        type: `urn:shaaj:problem:${code.toLowerCase().replaceAll('_', '-')}`,
        title,
        status,
        code,
        requestId,
      });
  }
}
