import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterDto } from '../dto/registerUser.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema.js';
import { Model } from 'mongoose'

@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(registerDto: RegisterDto) {
        // console.log("Received data at the user side:", registerDto);
        try {
            return await this.userModel.create({
                fName: registerDto.fName,
                lName: registerDto.lName,
                email: registerDto.email,
                password: registerDto.password
            });
        } catch (err: unknown) {

            const e = err as { code?: number };

            const duplicateKeyErrorCode = 11000; // MongoDB duplicate key error code
            if (e.code === duplicateKeyErrorCode) {
                throw new ConflictException("User with the given email already exists.");
            }

            throw err;
        }
        

    }

    async getUserById(userId: string) {
        return await this.userModel.findById(userId).exec();
    }
}
