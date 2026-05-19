# NestJS Syntax & Architecture Learning Project 🚀

Dự án này được thiết kế đặc biệt nhằm giúp người mới bắt đầu học **NestJS** nắm vững toàn bộ các khái niệm cốt lõi (Core Concepts) thông qua một kịch bản ứng dụng thực tế: **Quản lý sản phẩm (Products CRUD API)**.

Dự án đã tích hợp đầy đủ các thành phần tạo nên sức mạnh của NestJS, được tổ chức bài bản với chú thích chi tiết bằng tiếng Việt trong từng dòng code.

---

## 📂 Cấu trúc thư mục & Giải thích ý nghĩa

Dưới đây là cấu trúc các file chính được bổ sung vào dự án:

```text
src/
├── app.controller.ts        # Controller gốc (đã chuyển thành @Public)
├── app.module.ts            # Module gốc (đăng ký global Guard, Filter, Interceptor, Middleware)
├── app.service.ts           # Service gốc
├── main.ts                  # Điểm khởi đầu của ứng dụng (bootstrap)
│
├── common/                  # Chứa các thành phần dùng chung toàn hệ thống
│   ├── decorators/
│   │   └── public.decorator.ts    # Custom decorator @Public() để bỏ qua bảo mật API Key
│   ├── filters/
│   │   └── http-exception.filter.ts # Exception Filter toàn cục chuẩn hóa response lỗi JSON
│   ├── guards/
│   │   └── api-key.guard.ts       # Bảo vệ các API bằng cách check header 'x-api-key'
│   ├── interceptors/
│   │   ├── logging.interceptor.ts   # Đo lường và in ra console thời gian xử lý request (ms)
│   │   └── transform.interceptor.ts # Tự động đóng gói response thành dạng { success, statusCode, data }
│   ├── middleware/
│   │   └── logger.middleware.ts   # Ghi nhận log cơ bản cho mọi request HTTP đi qua hệ thống
│   └── pipes/
│       └── positive-int.pipe.ts   # Custom Pipe kiểm tra & ép kiểu ID thành số nguyên dương (>0)
│
└── products/                # Module Quản lý Sản phẩm (Business Domain)
    ├── dto/                 # Data Transfer Objects & Validation Rules
    │   ├── create-product.dto.ts
    │   └── update-product.dto.ts
    ├── interfaces/
    │   └── product.interface.ts   # Định nghĩa thực thể Product dưới dạng class
    ├── products.controller.ts     # Khai báo các API endpoints (/products)
    ├── products.module.ts         # Đóng gói controller và provider của miền sản phẩm
    └── products.service.ts        # Logic nghiệp vụ xử lý dữ liệu (In-Memory database)
```

---

## 🛠️ Giải thích 10 khái niệm cốt lõi trong NestJS

### 1. Modules (`@Module`)
*   **Ý nghĩa:** NestJS tổ chức code theo cấu trúc Module. Mỗi Module đóng vai trò đóng gói (encapsulate) các Controller và Service liên quan để làm cho code sạch, dễ mở rộng và tái sử dụng.
*   **Ví dụ:** `ProductsModule` đóng gói toàn bộ logic quản lý sản phẩm. `AppModule` là module gốc quản lý toàn bộ cấu hình toàn cục của hệ thống.

### 2. Controllers (`@Controller`)
*   **Ý nghĩa:** Controller chịu trách nhiệm định tuyến (routing) các HTTP requests đi tới ứng dụng và trả phản hồi (responses) về cho client.
*   **Ví dụ:** `ProductsController` chịu trách nhiệm xử lý các endpoint của `/products` (GET, POST, PUT, DELETE).

### 3. Providers / Services (`@Injectable`)
*   **Ý nghĩa:** Providers là xương sống của cơ chế **Dependency Injection (DI)** trong NestJS. Hầu hết các class đại diện cho logic nghiệp vụ (Service, Repository, Helper...) đều là Providers. Chúng được gán `@Injectable()` để NestJS tự quản lý việc khởi tạo và truyền chúng vào constructor của controller/service khác.
*   **Ví dụ:** `ProductsService` lưu trữ và xử lý CRUD các sản phẩm trong mảng in-memory.

### 4. Middleware (`NestMiddleware`)
*   **Ý nghĩa:** Middleware là các hàm chạy trước khi route handler (Controller) xử lý request. Thường dùng để log request, parse dữ liệu thô, hoặc xử lý cookie.
*   **Ví dụ:** `LoggerMiddleware` log lại chi tiết `METHOD /URL STATUS CODE - IP` cho mọi request.

### 5. Guards (`CanActivate`)
*   **Ý nghĩa:** Guards xác định xem request gửi tới có được cấp quyền truy cập hay không (Authentication & Authorization). Nó chạy sau Middleware nhưng trước Interceptors hay Pipes.
*   **Ví dụ:** `ApiKeyGuard` chặn mọi request không gửi kèm header `x-api-key` hợp lệ (được cấu hình trong `.env`).

### 6. Custom Decorators
*   **Ý nghĩa:** Giúp tạo ra các decorator tùy biến để gán metadata cho class hoặc method, giúp code ngắn gọn, sáng sủa.
*   **Ví dụ:** `@Public()` dùng để đánh dấu API đó không cần kiểm tra API Key. `ApiKeyGuard` sẽ đọc metadata này thông qua `Reflector` để cho phép bỏ qua xác thực.

### 7. Interceptors (`NestInterceptor`)
*   **Ý nghĩa:** Interceptors cho phép bạn can thiệp vào cả **trước** khi controller chạy và **sau** khi controller trả về dữ liệu. Dùng để biến đổi kết quả trả về, ghi log thời gian chạy, hoặc xử lý cache.
*   **Ví dụ:**
    *   `TransformInterceptor` định dạng lại mọi dữ liệu thành `{ success: true, statusCode, data: ... }`.
    *   `LoggingInterceptor` đo lường thời gian thực thi của API (in log thời gian thực thi bằng ms).

### 8. Pipes (`PipeTransform`)
*   **Ý nghĩa:** Pipes có 2 nhiệm vụ chính: biến đổi kiểu dữ liệu (Transformation) và kiểm tra tính hợp lệ (Validation). Nó chạy ngay trước khi data được truyền vào tham số của Controller.
*   **Ví dụ:**
    *   `ValidationPipe` (tích hợp sẵn): Kiểm tra các DTO được gửi lên trong body của request.
    *   `PositiveIntPipe` (tự viết): Bắt lỗi nếu client truyền ID không phải số hoặc là số âm (ví dụ `/products/-5` hay `/products/abc`).

### 9. Exception Filters (`ExceptionFilter`)
*   **Ý nghĩa:** Exception Filters bắt toàn bộ các lỗi xảy ra trong ứng dụng và chuyển đổi chúng thành phản hồi JSON có định dạng chuẩn mực mà bạn mong muốn, tránh lộ thông tin nhạy cảm của server.
*   **Ví dụ:** `HttpExceptionFilter` định dạng lại các lỗi HTTP thành dạng `{ success: false, statusCode, timestamp, path, method, error }`.

### 10. Config (`@nestjs/config`)
*   **Ý nghĩa:** Giúp tải các cấu hình môi trường từ file `.env` vào ứng dụng một cách an toàn và quản lý tập trung thông qua `ConfigService`.
*   **Ví dụ:** Giá trị cổng `PORT` và mã khóa `API_KEY` được định nghĩa trong file `.env` ngoài thư mục gốc.

---

## 🏃 Cài đặt và Khởi chạy

### Bước 1: Cài đặt các thư viện liên quan
Nếu bạn chưa cài, hãy chạy lệnh sau:
```bash
npm install
```

### Bước 2: Khởi chạy Server ở chế độ Watch Mode (tự động tải lại khi code thay đổi)
```bash
npm run start:dev
```
Server sẽ chạy mặc định tại cổng `http://localhost:3000`.

---

## 🧪 Hướng dẫn chạy thử nghiệm API bằng `curl`

Dưới đây là danh sách các câu lệnh `curl` để bạn test toàn bộ các tính năng từ thành công đến thất bại, giúp bạn hiểu cơ chế hoạt động của từng thành phần.

### 1. Test Root Endpoint (Được bỏ qua API Key)
*   **Mô tả:** Request được gán `@Public()`, LoggerMiddleware sẽ in thông tin HTTP request, LoggingInterceptor đo thời gian thực thi, và TransformInterceptor bao bọc dữ liệu trả về.
*   **Lệnh chạy:**
    ```bash
    curl http://localhost:3000
    ```
*   **Kết quả:**
    ```json
    {
      "success": true,
      "statusCode": 200,
      "data": "Hello World!"
    }
    ```

### 2. Lấy danh sách sản phẩm (Public API)
*   **Lệnh chạy:**
    ```bash
    curl http://localhost:3000/products
    ```
*   **Kết quả:** Trả về danh sách 2 sản phẩm mẫu đã bọc trong wrapper `success` và `statusCode`.

### 3. Lấy sản phẩm có ID hợp lệ (Public API)
*   **Lệnh chạy:**
    ```bash
    curl http://localhost:3000/products/1
    ```
*   **Kết quả:** Trả về thông tin sản phẩm Keychron K2.

### 4. Lấy sản phẩm với ID KHÔNG hợp lệ (Ví dụ: số âm hoặc chữ)
*   **Mô tả:** Kiểm tra Custom Pipe `PositiveIntPipe` và Exception Filter hoạt động.
*   **Lệnh chạy 1 (Số âm):**
    ```bash
    curl http://localhost:3000/products/-5
    ```
*   **Lệnh chạy 2 (Chữ ký tự):**
    ```bash
    curl http://localhost:3000/products/abc
    ```
*   **Kết quả lỗi nhận được (Chuẩn hóa bởi HttpExceptionFilter):**
    ```json
    {
      "success": false,
      "statusCode": 400,
      "timestamp": "2026-05-19T10:10:00.000Z",
      "path": "/products/abc",
      "method": "GET",
      "error": "Tham số \"id\" phải là một số nguyên hợp lệ!"
    }
    ```

### 5. Lấy sản phẩm không tồn tại trong database (Ví dụ: ID = 999)
*   **Mô tả:** Kiểm tra `NotFoundException` trong Service được ném ra và Exception Filter xử lý.
*   **Lệnh chạy:**
    ```bash
    curl http://localhost:3000/products/999
    ```
*   **Kết quả lỗi nhận được:**
    ```json
    {
      "success": false,
      "statusCode": 404,
      "timestamp": "2026-05-19T10:11:00.000Z",
      "path": "/products/999",
      "method": "GET",
      "error": "Không tìm thấy sản phẩm có ID = 999!"
    }
    ```

### 6. Thử tạo mới sản phẩm KHÔNG GỬI API Key (Guard chặn lại)
*   **Mô tả:** API POST `/products` không có `@Public()`, do đó `ApiKeyGuard` sẽ bắt và kiểm tra header `x-api-key`.
*   **Lệnh chạy:**
    ```bash
    curl -X POST http://localhost:3000/products \
      -H "Content-Type: application/json" \
      -d '{"name": "Chuột Gaming", "price": 500000, "category": "Electronics"}'
    ```
*   **Kết quả lỗi nhận được (401 Unauthorized):**
    ```json
    {
      "success": false,
      "statusCode": 401,
      "timestamp": "2026-05-19T10:12:00.000Z",
      "path": "/products",
      "method": "POST",
      "error": "API Key không hợp lệ hoặc thiếu!"
    }
    ```

### 7. Tạo mới sản phẩm với API Key HỢP LỆ (Thành công)
*   **Mô tả:** Header `x-api-key: my-super-secret-api-key` đúng với cấu hình trong `.env`.
*   **Lệnh chạy:**
    ```bash
    curl -X POST http://localhost:3000/products \
      -H "Content-Type: application/json" \
      -H "x-api-key: my-super-secret-api-key" \
      -d '{"name": "Tai nghe Sony WH-1000XM5", "price": 6500000, "category": "Electronics", "description": "Tai nghe chống ồn chủ động đỉnh cao."}'
    ```
*   **Kết quả:** Trả về sản phẩm mới được tạo thành công với ID = 3.

### 8. Tạo mới sản phẩm với Dữ liệu không hợp lệ (Validation DTO)
*   **Mô tả:** Tên sản phẩm quá ngắn (< 3 chữ) và giá âm (-100).
*   **Lệnh chạy:**
    ```bash
    curl -X POST http://localhost:3000/products \
      -H "Content-Type: application/json" \
      -H "x-api-key: my-super-secret-api-key" \
      -d '{"name": "Ta", "price": -100, "category": "Electronics"}'
    ```
*   **Kết quả lỗi nhận được (400 Bad Request):**
    ```json
    {
      "success": false,
      "statusCode": 400,
      "timestamp": "2026-05-19T10:14:00.000Z",
      "path": "/products",
      "method": "POST",
      "error": [
        "Tên sản phẩm phải có tối thiểu 3 ký tự!",
        "Giá sản phẩm không được nhỏ hơn 0!"
      ]
    }
    ```

### 9. Cập nhật thông tin sản phẩm (PUT)
*   **Lệnh chạy:**
    ```bash
    curl -X PUT http://localhost:3000/products/3 \
      -H "Content-Type: application/json" \
      -H "x-api-key: my-super-secret-api-key" \
      -d '{"price": 6200000, "description": "Đã cập nhật giá bán mới cực tốt!"}'
    ```
*   **Kết quả:** Thông tin sản phẩm ID = 3 được cập nhật và trường `updatedAt` tự động cập nhật thời gian hiện tại.

### 10. Xóa sản phẩm (DELETE)
*   **Lệnh chạy:**
    ```bash
    curl -X DELETE http://localhost:3000/products/3 \
      -H "x-api-key: my-super-secret-api-key"
    ```
*   **Kết quả:** Trả về HTTP Status `204 No Content` (body trống), chứng tỏ sản phẩm đã bị xóa thành công. Nếu bạn chạy tiếp GET `/products/3`, bạn sẽ nhận được lỗi 404 Not Found.
