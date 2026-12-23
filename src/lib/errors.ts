// 프로덕션 빌드에서는 클래스 이름이 압축되므로, name을 문자열로 직접 지정합니다.
export class AppError extends Error {
  readonly status: number;

  constructor(message: string, status: number, options?: ErrorOptions) {
    super(message, options);
    this.name = "AppError";
    this.status = status;
  }
}

export class ValidationError extends AppError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, 400, options);
    this.name = "ValidationError";
  }
}

export class NotFoundError extends AppError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, 404, options);
    this.name = "NotFoundError";
  }
}

export class DatabaseConfigError extends AppError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, 503, options);
    this.name = "DatabaseConfigError";
  }
}

export class DatabaseError extends AppError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, 500, options);
    this.name = "DatabaseError";
  }
}
