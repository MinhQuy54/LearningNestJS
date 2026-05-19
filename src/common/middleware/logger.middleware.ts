import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * LoggerMiddleware thực thi interface NestMiddleware.
 * Nó chạy trước tất cả các Guards, Interceptors và Route Handlers.
 * Rất phù hợp để ghi log sơ bộ, phân tích headers hoặc gắn dữ liệu vào request.
 */
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, ip } = req;
    const userAgent = req.get('user-agent') || '';

    // Lắng nghe sự kiện finish của response để ghi log sau khi phản hồi hoàn tất
    res.on('finish', () => {
      const { statusCode } = res;
      this.logger.log(
        `[Middleware] ${method} ${originalUrl} ${statusCode} - IP: ${ip} - UserAgent: ${userAgent}`,
      );
    });

    // Chuyển tiếp request sang middleware tiếp theo hoặc đi vào route handler
    next();
  }
}
