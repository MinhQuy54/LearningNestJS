import { IsNotEmpty, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';

/**
 * DTO dùng để cập nhật sản phẩm. Các trường được giữ tương tự như CreateProductDto
 * nhưng đều là tùy chọn (@IsOptional), cho phép cập nhật từng phần (Partial Update).
 */
export class UpdateProductDto {
  @IsString({ message: 'Tên sản phẩm phải là một chuỗi ký tự!' })
  @MinLength(3, { message: 'Tên sản phẩm phải có tối thiểu 3 ký tự!' })
  @IsOptional()
  name?: string;

  @IsNumber({}, { message: 'Giá sản phẩm phải là một số!' })
  @Min(0, { message: 'Giá sản phẩm không được nhỏ hơn 0!' })
  @IsOptional()
  price?: number;

  @IsString({ message: 'Mô tả phải là một chuỗi ký tự!' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'Danh mục phải là một chuỗi ký tự!' })
  @IsOptional()
  category?: string;
}
