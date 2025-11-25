import { Options, UserListOptions } from '../../common/customType';
import { User } from '../../models/user.model';
import BaseEntity from '../base-mongo.entity';

class UserEntity extends BaseEntity {
  constructor() {
    super(User);
  }


  // sample method to find a user by email
  getUsers = async (page: number = 1, limit: number = 10, query: Options<UserListOptions>) => {
    const pipeline = [];
    if (query.search) {
      pipeline.push({
        $match: {
          $or: [{ email: { $regex: query.search, $options: 'i' } }, { name: { $regex: query.search, $options: 'i' } }],
        },
      });
    }
    pipeline.push({
      $facet: {
        data: [
          { $sort: { createdAt: -1 as 1 } }, // Default sort by createdAt in descending order
          ...this.addSkipLimit(limit, page),
          { $project: { status: 1, startDate: 1, endDate: 1, leaveType: 1, isHalfDay: 1 } },
        ],
        total: [{ $count: 'count' }],
      },
    });

    pipeline.push({ $unwind: { path: '$total', preserveNullAndEmptyArrays: true } });

    const [{ data, total }] = await this.model.aggregate(pipeline);

    return this.finalPaginatedData(data, total?.count, limit, page);
  };
}

export const userEntityV1 = new UserEntity();
