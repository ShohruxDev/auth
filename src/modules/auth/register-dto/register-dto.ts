import { ApiProperty } from "@nestjs/swagger"
import { IsString, MinLength, IsNotEmpty, IsMobilePhone } from "class-validator"

export class RegisterDto {
    @ApiProperty({example:"Ali Valiyev"})
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    fullname : string

    @ApiProperty({example:"+998945985716"})
    @IsMobilePhone("uz-UZ")
    phone : string

    @ApiProperty({example:'1234567'})
    @IsString()
    @MinLength(6)
    password : string
}
