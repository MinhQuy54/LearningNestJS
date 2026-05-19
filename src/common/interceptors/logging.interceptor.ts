import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * LoggingInterceptor đo lường thời gian thực thi của một request.
 * Nó minh họa rõ cơ chế chạy trước (pre-controller) và sau (post-controller) của Interceptor.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('LoggingInterceptor');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    
    // Logic chạy TRƯỚC khi controller xử lý request
    const startTime = Date.now();
    this.logger.log(`[Bắt đầu] ${method} ${url}`);

    return next.handle().pipe(
      // Logic chạy SAU khi controller đã xử lý xong và trả về kết quả
      tap(() => {
        const duration = Date.now() - startTime;
        this.logger.log(`[Hoàn thành] ${method} ${url} - Thực thi trong: ${duration}ms`);
      }),
    );
  }
}
