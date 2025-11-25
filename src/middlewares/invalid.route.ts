import { Request, Response } from 'express';
import { utils } from '../utils/utils';
import { HttpStatusMessage } from '../common/enum';
import { ExceptionMessage } from '../common/response';
import { App } from '../bootstrap/app';

export const invalidRoute = (_: Request, res: Response) => {
  const error = utils.response.errorResponse(
    ExceptionMessage[App.language].INVALID_ROUTE,
    ExceptionMessage[App.language].INVALID_ROUTE,
    HttpStatusMessage.BAD_REQUEST,
  );
  res.status(error.code).send(error);
};
