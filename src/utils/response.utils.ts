import { HttpResponse } from '../interfaces/common.interface';
import { utils } from './utils';
import { HttpStatusCode, HttpStatusMessage } from '../common/enum';
import { ExceptionMessage, SuccessMessage } from '../common/response';
import { App } from '../bootstrap/app';

export class ResponseUtils {
  /**
   * @description Construct Success Response Object
   * @param {Record<string, any>} data Actual Data to be Provided in Response
   * @param {number} status Status Code for Response
   * @param {string} message Status message for Response
   * @returns {HttpResponse} Response Object
   */
  successResponse(
    data: Record<string, any>,
    message: (typeof SuccessMessage)[typeof App.language][keyof (typeof SuccessMessage)[typeof App.language]] = SuccessMessage[
      App.language
    ].SUCCESS,
    status: HttpStatusMessage = HttpStatusMessage.OK,
  ): HttpResponse {
    const response: HttpResponse = {
      code: this.getStatusCode(<keyof typeof HttpStatusCode>status),
      status: status,
      message: message,
      timestamp: Date.now(),
      data: data,
    };
    return response;
  }

  /**
   * @description Construct Error Response Object
   * @param error Error Object
   * @param message Error message
   * @param status status message and its status code
   * @returns {HttpResponse} Error Response Object
   */
  errorResponse(
    error: any,
    message: (typeof ExceptionMessage)[typeof App.language][keyof (typeof ExceptionMessage)[typeof App.language]] = ExceptionMessage[
      App.language
    ].SOMETHING_WENT_WRONG,
    status: HttpStatusMessage = HttpStatusMessage.BAD_REQUEST,
  ): HttpResponse {
    let ErrorResponse: HttpResponse = {
      code: error?.code || this.getStatusCode(<keyof typeof HttpStatusCode>status),
      status: error?.status || status,
      message: error?.message || message,
      timestamp: new Date().getTime(),
      data: {},
      ...(utils.isLocalEnv() && { error: error.data || error }),
    };
    if (ErrorResponse.code.toString().length > 3) {
      utils.consolelog('********************* INTERNAL SERVER ERROR *************************', ErrorResponse, false);
      status = HttpStatusMessage.INTERNAL_SERVER_ERROR;
      message = ExceptionMessage[App.language].INTERNAL_SERVER_ERROR;
      ErrorResponse = {
        code: this.getStatusCode(<keyof typeof HttpStatusCode>status),
        status: status,
        message: message,
        timestamp: Date.now(),
        data: null,
        ...(utils.isLocalEnv() && { error: error.data || error }),
      };
    }

    return ErrorResponse;
  }

  getStatusCode(code: keyof typeof HttpStatusCode): number {
    return HttpStatusCode[code] || HttpStatusCode.BAD_REQUEST;
  }
}
