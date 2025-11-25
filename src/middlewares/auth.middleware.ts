import { Request, Response, NextFunction } from 'express';
import { utils } from '../utils/utils';
import { CustomException } from '../utils/exception.utils';
import { ExceptionMessage } from '../common/response';
import { HttpStatusCode, HttpStatusMessage } from '../common/enum';
import { jwt } from '../utils/token.utils';
import { userEntityV1 } from '../entity/v1/user.entity';
import { App } from '../bootstrap/app';

class Auth {
  public async userAuth(req: Request, res: Response, next: NextFunction) {
    try {
      const bearerToken = req.headers?.['authorization'];
      const token = bearerToken?.split(' ')[1];
      if (!token) {
        throw new CustomException(
          ExceptionMessage[App.language].MISSING_PERMISSION_TOKEN,
          HttpStatusMessage.UNAUTHORIZED,
          HttpStatusCode.UNAUTHORIZED,
        ).getError();
      }
      const { _id: userId, tokenType } = jwt.verifyToken(token);
      const userData = await userEntityV1.findOne({ _id: userId });
      if (!userData) {
        throw new CustomException(
          ExceptionMessage[App.language].USER_NOT_EXISTS,
          HttpStatusMessage.UNAUTHORIZED,
          HttpStatusCode.UNAUTHORIZED,
        ).getError();
      }

      // if (userData.token !== token) {
      //   throw new CustomException(
      //     ExceptionMessage.SESSION_EXPIRED,
      //     HttpStatusMessage.UNAUTHORIZED,
      //     HttpStatusCode.UNAUTHORIZED,
      //   ).getError();
      // }

      res.locals.userData = userData;
      next();
    } catch (err) {
      const error = utils.response.errorResponse(err);
      res.status(error.code).send(error);
    }
  }

  public async adminAuth(req: Request, res: Response, next: NextFunction) {
    // try {
    //   const bearerToken = req.headers?.['authorization'];
    //   const token = bearerToken?.split(' ')[1];
    //   if (!token) {
    //     throw new CustomException(
    //       ExceptionMessage.MISSING_PERMISSION_TOKEN,
    //       HttpStatusMessage.UNAUTHORIZED,
    //       401,
    //     ).getError();
    //   }
    //   const { _id: userId } = jwt.verifyToken(token);
    //   const userData = await adminEntityV1.findOne({ _id: userId });
    //   if (!userData) {
    //     throw new CustomException(
    //       ExceptionMessage.USER_NOT_EXISTS,
    //       HttpStatusMessage.UNAUTHORIZED,
    //       401,
    //     ).getError();
    //   }
    //   if (userData.token !== token) {
    //     throw new CustomException(
    //       ExceptionMessage.SESSION_EXPIRED,
    //       HttpStatusMessage.UNAUTHORIZED,
    //       401,
    //     ).getError();
    //   }
    //   res.locals.userData = userData;
    //   next();
    // } catch (err) {
    //   const error = utils.response.errorResponse(err);
    //   res.status(error.code).send(error);
    // }
  }
}

export const auth = new Auth();
