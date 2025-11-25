import { Router } from 'express';
import { userControllerV1 } from '../../../controllers/v1/user.controller';
import { loginSchema } from '../../../validations/user.validation'
import { REQUEST_OBJECT } from '../../../common/enum';
import { validate } from '../../../middlewares/validator';

class UserRouteV1 {
  private userRouter: Router;
  constructor() {
    this.userRouter = Router();
  }

  /**
   * @description user's routes
   * @returns {Router}
   */
  loadUserRoutes(): Router {
    /**
     * @description User login route
     * @route POST /api/v1/user/login
     */

    this.userRouter.post('/login', validate(loginSchema, REQUEST_OBJECT.BODY), userControllerV1.login);
 


    return this.userRouter;
  }
}

export const userRouteV1 = new UserRouteV1();
