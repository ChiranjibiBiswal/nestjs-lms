import { Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { RegisterDto } from '../dto/registerUser.dto.js';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService
    ) {}

    async registerUser(registerUserDto: RegisterDto) {
        console.log("Register User Details:", JSON.stringify(registerUserDto));

        const saltRounds = 10;
        const hash = await bcrypt.hash(registerUserDto.password, saltRounds);

        const user = await this.userService.createUser({ ...registerUserDto, password: hash });

        const payload = { sub: user._id };
        const token = await this.jwtService.signAsync(payload);
        console.log("Generated JWT Token:", token);

        return { accessToken: token };
    }
}
