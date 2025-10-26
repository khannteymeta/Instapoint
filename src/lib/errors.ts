export class APIError extends Error {
  public status: number;
  public code?: string;
  public details?: string | number;

  constructor(
    message: string,
    status: number,
    code?: string,
    details?: string | number
  ) {
    super(message);
    this.name = "APIError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends APIError {
  constructor(message: string, details?: string | number) {
    super(message, 400, "VALIDATION_ERROR", details);
    this.name = "ValidationError";
  }
}

export class NotFoundError extends APIError {
  constructor(message: string = "Resource not found") {
    super(message, 404, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class UnauthorizedError extends APIError {
  constructor(message: string = "Unauthorized access") {
    super(message, 401, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class ServerError extends APIError {
  constructor(message: string = "Internal server error") {
    super(message, 500, "SERVER_ERROR");
    this.name = "ServerError";
  }
}

export class ConflictError extends APIError {
  constructor(message: string = "Conflict occurred") {
    super(message, 409, "CONFLICT");
    this.name = "ConflictError";
  }
}

export class BadRequestError extends APIError {
  constructor(message: string = "Bad request") {
    super(message, 400, "BAD_REQUEST");
    this.name = "BadRequestError";
  }
}
