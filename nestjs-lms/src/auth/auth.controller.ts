import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';

@Controller('auth')
export class AuthController {

    @Inject() private readonly authService: AuthService

    @Post('register')
    async register(@Body() registerUserDto: RegisterDto) {
        const token= await this.authService.registerUser(registerUserDto);
        return token;

    }

}
