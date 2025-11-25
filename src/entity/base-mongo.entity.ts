import {
  AggregateOptions,
  FilterQuery,
  InsertManyOptions,
  Model,
  MongooseUpdateQueryOptions,
  PipelineStage,
  ProjectionType,
  QueryOptions,
  Types,
  UpdateQuery,
} from 'mongoose';

export default class BaseEntity {
  protected model: Model<any>;

  constructor(mongoModel: Model<any>) {
    this.model = mongoModel;
  }

  ObjectId(id: string) {
    return new Types.ObjectId(id);
  }

  async saveData<Type>(data: Type) {
    try {
      return await new this.model(data).save();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async insertMany<Type>(data: Type, options: InsertManyOptions) {
    try {
      return await this.model.insertMany(data, options);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async distinct<T>(field: string, query: FilterQuery<T>) {
    try {
      return await this.model.distinct(field, query);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async find<T, Y>(query: FilterQuery<T>, projection?: ProjectionType<Y>, options?: QueryOptions) {
    try {
      return await this.model.find(query, projection, options).exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async findAll() {
    try {
      return await this.model.find().exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async findOne(query: FilterQuery<any>, projection?: ProjectionType<any>, options?: QueryOptions) {
    try {
      if (options != undefined) {
        options['lean'] = true;
      } else {
        options = { lean: true };
      }
      return await this.model.findOne(query, projection, options).exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async findById(id: Types.ObjectId, projection?: ProjectionType<any>, options?: QueryOptions) {
    try {
      return await this.model.findById(id, projection, options).exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async findOneAndUpdate(conditions: FilterQuery<any>, update: UpdateQuery<any>, options?: QueryOptions) {
    try {
      if (options != undefined) {
        options['writeConcern'] = { w: 'majority', wtimeout: 5000 };
      } else {
        options = { writeConcern: { w: 'majority', wtimeout: 5000 } };
      }
      return await this.model.findOneAndUpdate(conditions, update, options).exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async aggregateData(aggregateArray: PipelineStage[], options: AggregateOptions) {
    try {
      return await this.model.aggregate(aggregateArray, options).exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  paginationPipeline(page?: number, limit?: number) {
    const paginationQuery = [];
    if (page && limit) {
      paginationQuery.push({ $skip: (page - 1) * limit }, { $limit: limit });
    } else {
      paginationQuery.push({ $skip: 0 });
    }

    const pipeline = [
      {
        $facet: {
          rows: paginationQuery,
          total: [{ $count: 'count' }],
        },
      },
      { $unwind: { path: '$total', preserveNullAndEmptyArrays: true } },
    ];

    return pipeline;
  }

  async updateOne(query: FilterQuery<any>, update: UpdateQuery<any>, options?: MongooseUpdateQueryOptions) {
    try {
      return await this.model.updateOne(query, update, options).exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async updateMany(query: FilterQuery<any>, update: UpdateQuery<any>, options?: MongooseUpdateQueryOptions) {
    try {
      return await this.model.updateMany(query, update, options).exec();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async deleteMany(query: FilterQuery<any>) {
    try {
      return await this.model.deleteMany(query);
    } catch (error) {
      return Promise.reject(error);
    }
  }
  async deleteOne(query: FilterQuery<any>) {
    try {
      return await this.model.deleteOne(query);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async countDocuments(query: any) {
    try {
      return await this.model.countDocuments(query);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  addSkipLimit = (limit: number, pageNo: number) => {
    if (limit) {
      limit = Math.floor(Math.abs(limit));
      // If limit exceeds max limit
      if (limit > 100) {
        limit = 100;
      }
    } else {
      limit = 10;
    }
    if (pageNo && pageNo !== 0) {
      pageNo = Math.floor(Math.abs(pageNo));
    } else {
      pageNo = 1;
    }
    const skip = limit * (pageNo - 1);
    return [{ $skip: skip }, { $limit: limit }];
  };

  /**
   *@description Return a paginated data
   * @param data
   * @param total --> from $facet to count the document
   * @param limit
   * @param page
   * @returns
   */
  protected finalPaginatedData = (data: any, total: number, limit: number, page: number) => {
    limit = Math.floor(Math.abs(limit)) > 100 ? 100 : Math.floor(Math.abs(limit));
    const totalPages = Math.ceil(total / limit) || 0;
    const nextHit = page < totalPages;

    return { total: total || 0, page, totalPages, nextHit, limit, data };
  };
}
