import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { ApiKeyGuard } from './common/guards/api-key.guard';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

@Module({
  imports: [
    // 1. Cấu hình ConfigModule để tự động đọc file .env ở thư mục gốc
    // isGlobal: true giúp ConfigModule khả dụng trên toàn bộ ứng dụng mà không cần import lại
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    
    // 2. Import ProductsModule chứa logic CRUD sản phẩm
    ProductsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    
    // 3. Đăng ký ApiKeyGuard làm Guard toàn cục (Global Guard)
    // Cách đăng ký này giúp Guard có thể tự động inject các service như Reflector hay ConfigService
    {
      provide: APP_GUARD,
      useClass: ApiKeyGuard,
    },
    
    // 4. Đăng ký HttpExceptionFilter làm Exception Filter toàn cục (Global Filter)
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    
    // 5. Đăng ký LoggingInterceptor làm Interceptor toàn cục
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    
    // 6. Đăng ký TransformInterceptor làm Interceptor toàn cục để chuẩn hóa response
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  /**
   * Cấu hình Middleware.
   * NestModule yêu cầu triển khai method `configure` để áp dụng Middleware.
   */
  configure(consumer: MiddlewareConsumer) {
    // Áp dụng LoggerMiddleware cho tất cả các routes ('*')
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
