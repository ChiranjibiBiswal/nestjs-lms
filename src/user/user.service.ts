import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../dto/registerUser.dto.js';

@Injectable()
export class UserService {

    createUser(registerDto: RegisterDto) {
        console.log("Received data at the user side:", registerDto);
        return { message: "User created!" };
    }
}
