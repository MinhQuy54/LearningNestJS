import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './interfaces/product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

/**
 * ProductsService được gắn decorator `@Injectable()`.
 * Điều này báo cho NestJS biết class này có thể được quản lý bởi IoC Container và
 * được Inject (tiêm) vào các class khác (như Controller) thông qua constructor.
 */
@Injectable()
export class ProductsService {
  // Giả lập cơ sở dữ liệu lưu trong bộ nhớ RAM (In-Memory Database)
  private products: Product[] = [
    {
      id: 1,
      name: 'Bàn phím cơ Keychron K2',
      price: 1800000,
      description: 'Bàn phím cơ không dây Bluetooth 84 phím.',
      category: 'Electronics',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 2,
      name: 'Chuột Logitech MX Master 3S',
      price: 2500000,
      description: 'Chuột công thái học cao cấp dành cho lập trình viên.',
      category: 'Electronics',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  // Biến đếm để tự động tăng ID khi tạo sản phẩm mới
  private idCounter = 2;

  /**
   * Lấy danh sách tất cả sản phẩm, hỗ trợ lọc theo danh mục (category)
   */
  findAll(category?: string): Product[] {
    if (category) {
      return this.products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase(),
      );
    }
    return this.products;
  }

  /**
   * Tìm kiếm một sản phẩm cụ thể theo ID.
   * Nếu không tìm thấy, ném ra lỗi NotFoundException (Lỗi 404).
   */
  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      // NestJS cung cấp sẵn các HTTP Exceptions thông dụng
      throw new NotFoundException(`Không tìm thấy sản phẩm có ID = ${id}!`);
    }
    return product;
  }

  /**
   * Tạo mới một sản phẩm
   */
  create(createProductDto: CreateProductDto): Product {
    this.idCounter++;
    const newProduct: Product = {
      id: this.idCounter,
      ...createProductDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  /**
   * Cập nhật thông tin một sản phẩm theo ID (Partial Update)
   */
  update(id: number, updateProductDto: UpdateProductDto): Product {
    // Tận dụng hàm findOne để ném lỗi 404 nếu không tìm thấy sản phẩm
    const product = this.findOne(id);
    
    // Tiến hành cập nhật các trường mới
    const updatedProduct = {
      ...product,
      ...updateProductDto,
      updatedAt: new Date(), // Cập nhật thời gian sửa đổi
    };

    // Thay thế sản phẩm cũ bằng sản phẩm mới trong mảng
    this.products = this.products.map((p) => (p.id === id ? updatedProduct : p));

    return updatedProduct;
  }

  /**
   * Xóa một sản phẩm theo ID
   */
  remove(id: number): void {
    // Check xem sản phẩm có tồn tại không trước khi xóa
    this.findOne(id);
    
    // Lọc bỏ sản phẩm cần xóa khỏi mảng
    this.products = this.products.filter((p) => p.id !== id);
  }
}
