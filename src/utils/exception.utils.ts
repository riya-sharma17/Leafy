import { App } from '../bootstrap/app';
import { HttpStatusCode, HttpStatusMessage } from '../common/enum';
import { ExceptionMessage } from '../common/response';

export class ExceptionHandler {
  protected code: number;
  protected status: string;
  protected message: string;
  protected data: any;

  getError() {
    return {
      code: this.getStatusCode(<keyof typeof HttpStatusCode>this.status) || HttpStatusCode.BAD_REQUEST,
      status: this.status || HttpStatusMessage.BAD_REQUEST,
      message: this.message || HttpStatusMessage.BAD_REQUEST,
      data: this.data,
    };
  }

  getStatusCode(code: keyof typeof HttpStatusCode): number {
    return HttpStatusCode[code];
  }
}

export class CustomException extends ExceptionHandler {
  constructor(message: string, status?: HttpStatusMessage, code?: number) {
    super();
    this.code = code || HttpStatusCode.BAD_REQUEST;
    this.data = {
      message: message,
      type: message,
    };
    this.status = status || HttpStatusMessage.BAD_REQUEST;
    this.message = message;
  }
}

export class UnauthorizedException extends ExceptionHandler {
  constructor(message: string) {
    super();
    this.data = {
      message: message || ExceptionMessage[App.language].DEFAULT_MESSAGE,
    };
    this.status = HttpStatusMessage.UNAUTHORIZED;
  }
}

export class LoginException extends ExceptionHandler {
  constructor(error: any | null, status: HttpStatusMessage = HttpStatusMessage.BAD_REQUEST) {
    super();
    this.data = error;
    this.status = status;
  }
}
