class AppError extends Error {
  constructor(code = null, status, message) {
    super(message);

    this.code = code;
    this.status = status;
    this.message = message;
    this.name = this.constructor.name;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export class ServerError extends AppError {
  constructor(code, message) {
    super(code || "INTERNAL_ERROR", 500, message);
  }
}

export class AuthenticationError extends AppError {
  constructor(code, message) {
    super(code || "TOKEN_INVALID", 401, message);
  }
}

export class AuthorizationError extends AppError {
  constructor(code, message) {
    super(code || "NOT_PERMITTED", 403, message);
  }
}

export class NotFoundError extends AppError {
  constructor(code, message) {
    super(code || "NOT_FOUND", 404, message);
  }
}

export class RequestValidationError extends AppError {
  constructor(code, message, details) {
    super(code || "INVALID_PAYLOAD_ERROR", 400, message);
    this.details = details;
  }
}

export class EntityExistsError extends AppError {
  constructor(code, message) {
    super(code || "ENTITY_EXISTS", 409, message);
  }
}

export class CredentialsError extends AppError {
  constructor(code, message) {
    super(code || "INVALID_CREDENTIALS", 400, message);
  }
}
