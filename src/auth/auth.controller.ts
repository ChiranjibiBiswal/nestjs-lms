import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from '../dto/registerUser.dto.js';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {}
    
    @Post('register')
    register(@Body() registerUserDto: RegisterDto) {

        return this.authService.registerUser(registerUserDto)
    }
}
