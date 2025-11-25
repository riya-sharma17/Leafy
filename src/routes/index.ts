import { Router } from 'express';
import { routes } from './v1/routes.v1';

class V1Routes {
  private V1Router: Router;
  constructor() {
    this.V1Router = Router();
  }

  /**
   * @description connecting all routes to v1 route
   * @returns {Router}
   */
  loadV1Routes(): Router {
    /**
     * @description Binding all v1 routes with their path
     * @route  /api/v1
     */
    this.V1Router.use('/v1', routes.aggregateRoutes());
    return this.V1Router;
  }
}

export const routeV1 = new V1Routes();
