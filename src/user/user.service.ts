import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../dto/registerUser.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema.js';
import { Model } from 'mongoose'

@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(registerDto: RegisterDto) {
        // console.log("Received data at the user side:", registerDto);

        return await this.userModel.create({
            fName: registerDto.fName,
            lName: registerDto.lName,
            email: registerDto.email,
            password: registerDto.password
        })

    }
}
