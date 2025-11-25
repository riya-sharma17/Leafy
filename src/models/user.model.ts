import { Schema } from 'mongoose';
import { mongo } from '../providers/database/mongo.connection';
import { UserInterface } from '../interfaces/user.interface';
import { COLLECTION } from '../common/constants';

const userModel = new Schema<UserInterface>(
  {
    name: String,
    email: String,
    password: String,
  },
  { versionKey: false, timestamps: true, collection: COLLECTION.USER },
);

export const User = mongo.getConnection().model<UserInterface>(COLLECTION.USER, userModel);
