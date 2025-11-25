import Jwt from 'jsonwebtoken';
import { CONFIG } from '../common/config';
import { CustomException } from './exception.utils';
import { JWT } from '../common/constants';
import { utils } from './utils';
import { DataForUserToken } from '../interfaces/user.interface';
import { HttpStatusMessage } from '../common/enum';
import { ExceptionMessage } from '../common/response';
import { App } from '../bootstrap/app';

class JwtToken {
  private cert: string = CONFIG.JWT_SECRET;

  /**
   * @description This method is used to create User bearer access token.
   * @param { userData } userData data for payload
   * @returns { string } accessToken
   */
  generateToken(userData: any, tokenType: keyof typeof JWT.TOKEN) {
    try {
      const payload: DataForUserToken = {
        _id: userData._id,
        tokenType: tokenType,
      };
      const tokenOptions: Jwt.SignOptions = { algorithm: 'HS256' };
      tokenOptions['expiresIn'] = JWT.EXPIRY;
      return Jwt.sign(payload, this.cert, tokenOptions);
    } catch (error) {
      utils.consolelog('generateToken Catch block', error);
      throw error;
    }
  }

  verifyToken(token: string) {
    try {
      return Jwt.verify(token, this.cert) as DataForUserToken;
    } catch (error) {
      utils.consolelog('verifyToken', error, false);
      if (error instanceof Jwt.TokenExpiredError) {
        throw new CustomException(
          ExceptionMessage[App.language].SESSION_EXPIRED,
          HttpStatusMessage.UNAUTHORIZED,
          401,
        ).getError();
      }

      throw new CustomException(
        ExceptionMessage[App.language].TOKENIZATION_ERROR,
        HttpStatusMessage.UNAUTHORIZED,
        401,
      ).getError();
    }
  }
}

export const jwt = new JwtToken();
