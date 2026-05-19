import { IsNotEmpty, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';

/**
 * DTO (Data Transfer Object) dùng để chứa dữ liệu khi tạo một sản phẩm mới.
 * Nó định nghĩa các điều kiện ràng buộc dữ liệu (Validation Rules) bằng decorator.
 */
export class CreateProductDto {
  @IsString({ message: 'Tên sản phẩm phải là một chuỗi ký tự!' })
  @IsNotEmpty({ message: 'Tên sản phẩm không được để trống!' })
  @MinLength(3, { message: 'Tên sản phẩm phải có tối thiểu 3 ký tự!' })
  name: string;

  @IsNumber({}, { message: 'Giá sản phẩm phải là một số!' })
  @Min(0, { message: 'Giá sản phẩm không được nhỏ hơn 0!' })
  price: number;

  @IsString({ message: 'Mô tả phải là một chuỗi ký tự!' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'Danh mục phải là một chuỗi ký tự!' })
  @IsNotEmpty({ message: 'Danh mục không được để trống!' })
  category: string;
}
