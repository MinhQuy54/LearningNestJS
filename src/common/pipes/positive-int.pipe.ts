import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

/**
 * PositiveIntPipe thực thi interface PipeTransform.
 * Pipes dùng để:
 * 1. Transformation: Chuyển đổi kiểu dữ liệu đầu vào (ví dụ từ string sang number).
 * 2. Validation: Đảm bảo dữ liệu hợp lệ trước khi đưa vào controller.
 */
@Injectable()
export class PositiveIntPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    // 1. Ép kiểu chuỗi nhận được sang số nguyên
    const val = parseInt(value, 10);

    // 2. Kiểm tra xem có phải là số hợp lệ không (NaN)
    if (isNaN(val)) {
      throw new BadRequestException(
        `Tham số "${metadata.data}" phải là một số nguyên hợp lệ!`,
      );
    }

    // 3. Kiểm tra xem số đó có lớn hơn 0 hay không
    if (val <= 0) {
      throw new BadRequestException(
        `Tham số "${metadata.data}" phải là một số nguyên dương (> 0)!`,
      );
    }

    // Trả về giá trị đã được chuyển đổi thành kiểu number
    return val;
  }
}
