import { userEntityV1 } from '../../entity/v1/user.entity';
import { Request, Response } from 'express';
import { utils } from '../../utils/utils';
import { SuccessMessage } from '../../common/response';
import { App } from '../../bootstrap/app';
import { Options, UserListOptions } from '../../common/customType';
import { PaginationInterface } from '../../interfaces/common.interface';

class UserController {
  login = async (req: Request, res: Response) => {
    try {
      const user = await userEntityV1.findOne({ email: req.body.email });
      const finalRes = utils.response.successResponse(user, SuccessMessage[App.language].LOGGED_IN);
      res.status(finalRes.code).send(finalRes);
    } catch (err: any) {
      const error = utils.response.errorResponse(err);
      res.status(error.code).send(error);
    }
  };

  signup = async (req: Request, res: Response) => {
    try {
      const hashedPassword = utils.hashData(req.body.password);
      const user = await userEntityV1.saveData({ email: req.body.email, password: hashedPassword });
      const finalRes = utils.response.successResponse(user, SuccessMessage[App.language].SIGNED_UP);
      res.status(finalRes.code).send(finalRes);
    } catch (err: any) {
      const error = utils.response.errorResponse(err);
      res.status(error.code).send(error);
    }
  };

  userList = async (req: Request, res: Response) => {
    try {
      const { page, limit }: PaginationInterface = req.query;
      // const { search }: Options = req.query; // optional use case
      const { search, role }: Options<UserListOptions> = req.query; // with generic type for user list options
      const users = await userEntityV1.getUsers(page, limit, { search, role });
      const finalRes = utils.response.successResponse(users);
      res.status(finalRes.code).send(finalRes);
    } catch (err: any) {
      const error = utils.response.errorResponse(err);
      res.status(error.code).send(error);
    }
  };
}

export const userControllerV1 = new UserController();
