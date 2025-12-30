import {
  Model,
  MongooseUpdateQueryOptions,
  ProjectionType,
  QueryOptions,
  RootFilterQuery,
  Types,
  UpdateQuery,
} from 'mongoose';

export abstract class DBRepo<T> {
  constructor(private readonly model: Model<T>) {}
  async find({
    filter= {},
    projection = {},
    options = {},
  }: {
    filter?: RootFilterQuery<T>;
    projection?: ProjectionType<T>;
    options?: QueryOptions<T>;
  }) {
    return await this.model.find(filter, projection, options);
  }

  async findOne({
    filter,
    projection = {},
    options = {},
  }: {
    filter: RootFilterQuery<T>;
    projection?: ProjectionType<T>;
    options?: QueryOptions<T>;
  }) {
    return await this.model.findOne(filter, projection, options);
  }

  async findById({
    id,
    projection = {},
    options = {},
  }: {
    id: Types.ObjectId;
    projection?: ProjectionType<T>;
    options?: QueryOptions<T>;
  }) {
    return await this.model.findById(id, projection, options);
  }

  async create({ data }: { data: Partial<T> }) {
    return await this.model.create(data);
  }

  async findOneAndUpdate({
    filter,
    update,
    options = {},
  }: {
    filter: RootFilterQuery<T>;
    update: Partial<T>;
    options?: QueryOptions<T>;
  }) {
    return await this.model.findOneAndUpdate(filter, update, options);
  }

  async findByIdAndUpdate({
    id,
    update,
    options = {},
  }: {
    id: Types.ObjectId;
    update: Partial<T>;
    options?: QueryOptions<T>;
  }) {
    return await this.model.findByIdAndUpdate(id, update, options);
  }

  async findByIdAndDelete({
    id,
    options = {},
  }: {
    id: Types.ObjectId;
    options?: QueryOptions<T>;
  }) {
    return await this.model.findByIdAndDelete(id, options);
  }

  async findOneAndDelete({
    filter,
    options = {},
  }: {
    filter?: RootFilterQuery<T>;
    options?: QueryOptions<T>;
  }) {
    return await this.model.findOneAndDelete(filter, options);
  }

  async upadateOne({
    filter,
    update,
    options = {},
  }: {
    filter: RootFilterQuery<T>;
    update: UpdateQuery<T>;
    options?: MongooseUpdateQueryOptions<T>;
  }) {
    return await this.model.updateOne(filter, update, options);
  }

  async deleteOne({
    filter,
    options = {},
  }: {
    filter: RootFilterQuery<T>;
    options?: MongooseUpdateQueryOptions<T>;
  }) {
    return await this.model.deleteOne(filter, options);
  }
}
