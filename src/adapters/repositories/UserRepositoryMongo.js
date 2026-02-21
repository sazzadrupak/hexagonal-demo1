import { UserRepository } from '../ports/interfaces.js';
import UserModel from '../../infratructure/database/UserModel.js';

export class UserRepositoryMongo extends UserRepository {
  async findByEmail(email) {
    return await UserModel.findOne({ email });
  }

  async save(user) {
    const userModel = new UserModel(user);
    await userModel.save();
  }
}