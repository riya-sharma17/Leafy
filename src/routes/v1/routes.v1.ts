import { Router } from 'express';
import { userRouteV1 } from './user/user.route';

class Routes {
  private router: Router;
  constructor() {
    this.router = Router();
  }

  /**
   * @description Binding all routes with their path
   * @returns {Router}
   */
  aggregateRoutes(): Router {
    /**
     * @description User routes
     * @route /api/v1/user
     */
    this.router.use('/user', userRouteV1.loadUserRoutes());

    return this.router;
  }
}

export const routes = new Routes();
