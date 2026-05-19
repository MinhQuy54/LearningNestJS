import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * HttpExceptionFilter bắt (catch) tất cả các ngoại lệ (errors) kế thừa từ class HttpException.
 * Nó định dạng lại response trả về cho client theo cấu trúc thống nhất.
 */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    
    // Lấy status code của lỗi (ví dụ: 400, 404, 403, 500)
    const status = exception.getStatus();
    
    // Lấy nội dung thông báo lỗi từ Exception
    const exceptionResponse = exception.getResponse();
    
    // Chuẩn hóa thông báo lỗi (có thể là chuỗi hoặc object chứa mảng các lỗi validate)
    const message =
      typeof exceptionResponse === 'object' && exceptionResponse !== null
        ? (exceptionResponse as any).message || exceptionResponse
        : exceptionResponse;

    // Trả về response JSON chuẩn hóa cho client
    response.status(status).json({
      success: false,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      error: message,
    });
  }
}
