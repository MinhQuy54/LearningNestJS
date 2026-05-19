import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

/**
 * ApiKeyGuard thực thi interface CanActivate.
 * Guard quyết định xem một request có được phép tiếp tục đi vào controller hay không.
 * Nếu trả về true: Cho phép đi tiếp.
 * Nếu trả về false hoặc throw Exception: Chặn request lại.
 */
@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(
    // Reflector dùng để đọc metadata đã được gán bởi custom Decorators (như @Public)
    private readonly reflector: Reflector,
    // ConfigService dùng để đọc các cấu hình môi trường (.env)
    private readonly configService: ConfigService,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // 1. Kiểm tra xem route hiện tại có được đánh dấu là @Public hay không
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(), // Đọc metadata từ function xử lý route
      context.getClass(),   // Đọc metadata từ class controller chứa function đó
    ]);

    // Nếu là public route, cho phép truy cập ngay mà không cần check API Key
    if (isPublic) {
      return true;
    }

    // 2. Lấy request object từ context
    const request = context.switchToHttp().getRequest();
    // Lấy API Key từ header 'x-api-key' của request gửi lên
    const apiKeyHeader = request.headers['x-api-key'];
    // Lấy API Key chuẩn được định nghĩa trong file .env
    const validApiKey = this.configService.get<string>('API_KEY');

    // 3. So sánh API Key gửi lên với API Key chuẩn
    if (apiKeyHeader !== validApiKey) {
      // Nếu không khớp, ném ra lỗi 401 Unauthorized
      throw new UnauthorizedException('API Key không hợp lệ hoặc thiếu!');
    }

    return true;
  }
}
