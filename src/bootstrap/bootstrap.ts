import { App } from './app';
import { utils } from '../utils/utils';
import { mongo } from '../providers/database/mongo.connection';

export class Bootstrap {
  constructor() {
    this.startApplication();
  }
  private startApplication() {
    mongo
      .init()
      .then(async () => {
        // creating app to start listening
        App.getInstance();
      })
      .catch((err) => utils.consolelog('startApplication', err));
  }
}
