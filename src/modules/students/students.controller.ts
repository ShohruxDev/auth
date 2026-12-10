import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service.js';
import { StudentDto } from './dto/create.student.dto.js';
import { AuthGuard } from '../../common/guards/auth-guard.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../../generated/prisma/enums.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { RoleGuard } from '../../common/guards/role-guard.js';

@ApiBearerAuth()
@Controller('students')
export class StudentsController {
    constructor(private readonly studentService : StudentsService){}
    
    
    @ApiOperation({
        summary:`${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin, Roles.teacher)
    @Post()
    createStudent(@Body() payload : StudentDto){
     return this.studentService.createStudent(payload)
    }
}
