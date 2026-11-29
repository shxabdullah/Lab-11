import {
  ArgumentsHost,
  CallHandler,
  CanActivate,
  Catch,
  ExceptionFilter,
  ExecutionContext,
  HttpException,
  Injectable,
  NestInterceptor,
  UnsupportedMediaTypeException,
} from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import { randomUUID } from "node:crypto";
import { IncomingMessage, ServerResponse } from "node:http";
import { performance } from "node:perf_hooks";
import { tap } from "rxjs";

export function assignRequestId(
  _request: IncomingMessage,
  response: ServerResponse,
  next: () => void,
): void {
  response.setHeader("X-Request-Id", randomUUID());
  next();
}

@Injectable()
export class JsonBodyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<IncomingMessage>();
    const mediaType = request.headers["content-type"]?.split(";")[0].trim().toLowerCase();
    if (mediaType !== "application/json") {
      throw new UnsupportedMediaTypeException("Send the request body as application/json.");
    }
    return true;
  }
}

@Injectable()
export class RequestTimingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const response = context.switchToHttp().getResponse<ServerResponse>();
    const start = performance.now();
    return next.handle().pipe(
      tap(() => response.setHeader("Server-Timing", `nest;dur=${(performance.now() - start).toFixed(2)}`)),
    );
  }
}

@Catch(HttpException)
export class RequestExceptionFilter implements ExceptionFilter {
  constructor(private readonly adapterHost: HttpAdapterHost) {}

  catch(exception: HttpException, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<ServerResponse>();
    const statusCode = exception.getStatus();
    const details = exception.getResponse();
    const body = typeof details === "string" ? { message: details } : details;
    this.adapterHost.httpAdapter.reply(
      response,
      { statusCode, ...body, requestId: response.getHeader("X-Request-Id") },
      statusCode,
    );
  }
}
