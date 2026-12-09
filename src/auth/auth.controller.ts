import { Body, Controller, Get, Post, Req, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from '../dto/registerUser.dto.js';
import { AuthGuard } from './auth.guard.js';
import { UserService } from '../user/user.service.js';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService,
        private readonly userService: UserService
    ) {}
    
    @Post('register')
    async register(@Body() registerUserDto: RegisterDto) {

        const receivedToken = await this.authService.registerUser(registerUserDto);

        return receivedToken;
    }

    @UseGuards(AuthGuard)
    @Get('profile')
    async getProfile(@Request() req: any) {
        const userId = req.user.sub;

        const user = await this.userService.getUserById(userId);
        console.log("Retrieved user details:", JSON.stringify(user));

        const userDetails = {
            userId: user?._id,
            fName: user?.fName,
            lName: user?.lName,
            email: user?.email,
            role: user?.role
        };
        return userDetails;
    }
}
