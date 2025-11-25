import mongoose, { Connection, createConnection, STATES } from 'mongoose';
import { CONFIG } from '../../common/config';

class MongoConnection {
  private connection: Connection;
  private maxTimeOut = 10000; // 10 sec
  private timeInterval = 2500; // 2.5 sec
  private startTime: number;
  constructor() {
    this.initiateMongoConnection();
    this.startTime = Date.now();
  }

  init = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      const checkConnection = () => {
        if (this.connection?.readyState === STATES.connected) {
          return resolve('Database connected');
        }
        if (Date.now() - this.startTime > this.maxTimeOut) {
          return reject('Unable to establish mongo connection within 10 seconds');
        }
        setTimeout(checkConnection, this.timeInterval);
      };
      checkConnection();
    });
  };

  /**
   * @description MongoDb Connection
   */
  private initiateMongoConnection() {
    if (!this.connection) {
      this.connection = createConnection(this.getConnectionUri(), { serverSelectionTimeoutMS: this.maxTimeOut });
      this.registerConnectionEvent();
      mongoose.set('debug', true);
    }
  }

  /**
   * @description Fetch Configuration for Mongo
   * @returns Mongo Connection string
   */
  getConnectionUri() {
    return CONFIG.MONGO_URI;
  }

  /**
   * @description Register event to trace connection and Error from Mongo
   */
  private registerConnectionEvent() {
    this.connection.on('error', console.error.bind(console, 'MongoDB connection error:'));
    this.connection.once('open', () => {
      console.log('MongoDB connected successfully!,\nconnected to ', this.getConnectionUri());
    });
  }

  getConnection(): Connection {
    return this.connection;
  }
}

export const mongo = new MongoConnection();
