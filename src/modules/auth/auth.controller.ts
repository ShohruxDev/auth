import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './register-dto/register-dto.js';
import { LoginDto } from './register-dto/login.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService : AuthService){
    }
    
    @Post("login")
    login(@Body() payload : LoginDto){
        return this.authService.login(payload)
    }

    @Post("register")
    register(@Body() payload : RegisterDto){
     return this.authService.register(payload)
    }
}
