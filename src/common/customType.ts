import { SORT_ORDER } from './constants';

export type SortOrder = typeof SORT_ORDER.ASC | typeof SORT_ORDER.DESC;
export type Options<K extends string | number | symbol = ''> = {
  userId?: string;
  search?: string;
  sortOrder?: SortOrder;
  sortBy?: string;
  filter?: string;
  filterBy?: string;
} & { [key in K]?: string };

export type UserListOptions = 'status' | 'role';
