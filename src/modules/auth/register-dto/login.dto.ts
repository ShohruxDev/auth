import { ApiProperty } from "@nestjs/swagger"
import { IsMobilePhone, IsString, MinLength } from "class-validator"

export class LoginDto {
    @ApiProperty({example:"+998945985716"})
    @IsMobilePhone("uz-UZ")
    phone : string

    @ApiProperty({example:'1234567'})
    @IsString()
    @MinLength(6)
    password : string
}