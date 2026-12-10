import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import { StudentDto } from './dto/create.student.dto.js';

@Injectable()
export class StudentsService {
    constructor(private prisma : PrismaService,
        private jwtService : JwtService
        ){

    }

    async createStudent(payload : StudentDto){
      let student =  await this.prisma.student.create({
            data: payload
        })

        return {
            success : true,
            message : "Student Created",
            accessToken : this.jwtService.sign({id:student.id, role:"student"},{secret:process.env.SECRET_KEY})
        }
    }
}
