import { Request, Response, NextFunction } from 'express';
import { REQUEST_OBJECT } from '../common/enum';
import { utils } from '../utils/utils';
import { Schema } from 'joi';

/**
 * @description Joi validation for request object
 * @param schema Joi schema object to validate request object
 * @param toValidate indcates which object of {req} to validate i.e. [BODY,QUERY,PARAMS,HEADERS] ,default to {req.body}
 * @returns {next}
 */
export const validate = (schema: Schema, toValidate: REQUEST_OBJECT = REQUEST_OBJECT.BODY) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await schema.validateAsync(req[toValidate]);
      if (req[toValidate] !== REQUEST_OBJECT.HEADERS) req[toValidate] = result;
      next();
    } catch (err) {
      const error = utils.response.errorResponse(err);
      res.status(error.code).send(error);
    }
  };
};
