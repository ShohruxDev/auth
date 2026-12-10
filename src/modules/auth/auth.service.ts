import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { RegisterDto } from './register-dto/register-dto.js';
import argon from 'argon2'
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './register-dto/login.dto.js';
@Injectable()
export class AuthService {
    constructor(private prisma : PrismaService,
        private jwtService : JwtService
        ){}

    async register(payload : RegisterDto){
        const hashPassword = await argon.hash(payload.password)

        const existuser = await this.prisma.user.findFirst({
            where:{
                phone: payload.phone
            }
        })

        if (existuser) {
            throw new ConflictException('User already exist this phone')
        }
      let newUser =  await this.prisma.user.create({
            data:{
                ...payload,
                password : hashPassword
            }
        })

        return {
            success : true,
            message : "User successfuly registered",
            accessToken : this.jwtService.sign({id:newUser.id, role:newUser.role},{secret:process.env.SECRET_KEY})
        }
    }

    async login(payload : LoginDto){
     let existuser = await this.prisma.user.findFirst({
        where:{
            phone:payload.phone
        }
     })

     if (!existuser) {
          throw new NotFoundException("User not found with this phone or password")  
     }
     if (!await argon.verify(existuser.password, payload.password)) {
        throw new NotFoundException("User not found with this phone or password")  
     }

     return {
        success : true,
        message : "User successfuly login",
        accessToken : this.jwtService.sign({id:existuser.id, role:existuser.role},{secret:process.env.SECRET_KEY})
    }
    }
}
