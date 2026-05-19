import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './interfaces/product.interface';
import { PositiveIntPipe } from '../common/pipes/positive-int.pipe';
import { Public } from '../common/decorators/public.decorator';

/**
 * Controller chịu trách nhiệm nhận request từ client, chuyển tiếp xử lý cho Service,
 * và trả về phản hồi thích hợp.
 * Đang sử dụng prefix route là '/products'.
 */
@Controller('products')
export class ProductsController {
  // Tiêm (Inject) ProductsService thông qua constructor
  constructor(private readonly productsService: ProductsService) {}

  /**
   * Lấy danh sách sản phẩm.
   * Route: GET /products hoặc GET /products?category=Electronics
   * Ở đây sử dụng Decorator `@Public()` để báo rằng API này không yêu cầu API Key.
   */
  @Get()
  @Public()
  findAll(@Query('category') category?: string): Product[] {
    return this.productsService.findAll(category);
  }

  /**
   * Lấy chi tiết sản phẩm theo ID.
   * Route: GET /products/:id
   * Sử dụng Custom Pipe `PositiveIntPipe` để kiểm tra ID truyền vào:
   * - Phải là số.
   * - Phải là số nguyên dương (> 0).
   * Cũng được đánh dấu `@Public()`.
   */
  @Get(':id')
  @Public()
  findOne(@Param('id', PositiveIntPipe) id: number): Product {
    return this.productsService.findOne(id);
  }

  /**
   * Tạo mới một sản phẩm.
   * Route: POST /products
   * Yêu cầu API Key (không gắn @Public, mặc định Guard sẽ kích hoạt).
   * Sử dụng ValidationPipe tích hợp sẵn của NestJS để tự động validate Body của request dựa theo DTO.
   */
  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  create(@Body() createProductDto: CreateProductDto): Product {
    return this.productsService.create(createProductDto);
  }

  /**
   * Cập nhật thông tin một sản phẩm.
   * Route: PUT /products/:id
   * Yêu cầu API Key.
   * Kết hợp cả PositiveIntPipe (cho param ID) và ValidationPipe (cho body DTO).
   */
  @Put(':id')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  update(
    @Param('id', PositiveIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
  ): Product {
    return this.productsService.update(id, updateProductDto);
  }

  /**
   * Xóa một sản phẩm.
   * Route: DELETE /products/:id
   * Yêu cầu API Key.
   * Sử dụng PositiveIntPipe để validate ID truyền vào.
   * Trả về HTTP Code 204 No Content khi thực hiện thành công.
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', PositiveIntPipe) id: number): void {
    this.productsService.remove(id);
  }
}
