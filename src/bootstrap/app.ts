import cors from 'cors';
import { routeV1 } from '../routes';
import { CONFIG } from '../common/config';
import express, { Express, json, NextFunction, Request, Response } from 'express';
import { invalidRoute } from '../middlewares/invalid.route';
import { utils } from '../utils/utils';
import { LANGUAGE } from '../common/constants';
import { SuccessMessage } from '../common/response';
import { format, transports } from 'winston';
import { errorLogger, logger } from 'express-winston';

export class App {
  private app: Express;
  private port: number = CONFIG.PORT;
  public static language: keyof typeof LANGUAGE = LANGUAGE.EN;
  private static instance: App;
  constructor() {
    this.app = express();
    this.globalMiddlewares();
    this.setLanguage();
    this.requestLogger();
    this.loadRoutes();
    this.initializeServer();
  }

  globalMiddlewares() {
    this.app.use(json());
    this.app.use(
      cors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      }),
    );
  }

  /**
   * @description Load All Routes
   */
  private loadRoutes() {
    this.app.get('/', (_: Request, res: Response) => {
      const finalRes = utils.response.successResponse({}, SuccessMessage[App.language].WELCOME_MESSAGE);
      res.status(finalRes.code).send(finalRes);
    });
    this.app.use('/api', routeV1.loadV1Routes());
    this.app.use(invalidRoute);
  }

  /**
   * @description Initiate Express Server
   */
  private initializeServer() {
    this.app.listen(this.port, () => {
      console.log(`Server is running at http://localhost:${this.port}`);
    });
  }
  /**
   * @description set language according to user's choice for each request
   */
  private setLanguage() {
    this.app.use('/', (req: Request, _: Response, next: NextFunction) => {
      const local = req.headers?.['language'] as keyof typeof LANGUAGE;
      App.language = ['EN'].includes(local) ? local : LANGUAGE.EN;
      next();
    });
  }

  /**
   * @description Singleton class method
   * @returns
   */
  static getInstance() {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new App();
    return this.instance;
  }

  /**
   * @description logs on every request is completed or error
   */
  private requestLogger() {
    const cwd = process.cwd();
    const { combine, timestamp, prettyPrint } = format;
    const transport = utils.isLocalEnv()
      ? new transports.Console()
      : new transports.File({ filename: `${cwd}/logger/combined.log`, level: 'info' });

    this.app.use(
      logger({
        format: combine(timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }), prettyPrint()),
        colorize: true,
        requestWhitelist: ['query', 'body', 'params'], //['url', 'headers', 'method', 'httpVersion', 'originalUrl', 'query']
        transports: [new transports.Console()],
      }),
    );

    this.app.use(
      errorLogger({
        format: combine(timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }), prettyPrint()),
        requestWhitelist: ['query', 'body'], //['url', 'headers', 'method', 'httpVersion', 'originalUrl', 'query']
        transports: [transport],
      }),
    );
  }
}
