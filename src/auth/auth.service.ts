import { Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { RegisterDto } from '../dto/registerUser.dto.js';

@Injectable()
export class AuthService {
    
    constructor(private readonly userService: UserService) {}

    registerUser(registerUserDto: RegisterDto) {
        console.log("Register User Details:", registerUserDto);
        // return { message: "User registered successfully" }
        return this.userService.createUser()
    }
}
