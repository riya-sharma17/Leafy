import { JWT } from '../common/constants';

export interface DataForUserToken {
  _id: string;
  tokenType: keyof typeof JWT.TOKEN;
}

export interface UserInterface {
  name: string;
  email: string;
  password: string;
}
