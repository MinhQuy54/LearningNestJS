import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Interface đại diện cho cấu trúc response chuẩn
export interface ResponseWrapper<T> {
  success: boolean;
  statusCode: number;
  data: T;
}

/**
 * TransformInterceptor chặn (intercept) response sau khi controller xử lý xong
 * và đóng gói dữ liệu đó vào một cấu trúc JSON chuẩn trước khi gửi về client.
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ResponseWrapper<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ResponseWrapper<T>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();
    const statusCode = response.statusCode; // Lấy HTTP Status Code hiện tại

    return next.handle().pipe(
      map((data) => ({
        success: true,
        statusCode,
        data: data === undefined ? null : data, // Đảm bảo luôn có key 'data'
      })),
    );
  }
}
