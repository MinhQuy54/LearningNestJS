import { SetMetadata } from '@nestjs/common';

// Khóa (key) dùng để lưu và truy xuất metadata trong context của request
export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Decorator `@Public()` dùng để đánh dấu một route handler là công khai (không cần check API Key/Auth)
 * Nó lưu metadata với key `isPublic` và giá trị `true` trên route handler đó.
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
