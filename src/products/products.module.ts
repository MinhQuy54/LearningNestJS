import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

/**
 * ProductsModule đóng vai trò là "container" chứa các Controllers và Providers
 * liên quan đến thực thể Product.
 * Mô hình Module giúp mã nguồn được đóng gói gọn gàng, độc lập và dễ tái sử dụng.
 */
@Module({
  controllers: [ProductsController], // Các controller thuộc module này
  providers: [ProductsService], // Các provider (service, repository...) thuộc module này
  exports: [ProductsService], // Export ra ngoài nếu các module khác cần sử dụng
})
export class ProductsModule {}
