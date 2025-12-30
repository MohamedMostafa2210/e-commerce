import { ArgumentMetadata, BadRequestException, PipeTransform } from "@nestjs/common";
import { signUpDTO } from "src/auth/authDTO/signUp.dto";





export class TestPipe  implements PipeTransform{
    transform(value: signUpDTO, metadata: ArgumentMetadata) {
        console.log({
            value,
            metadata
        });
        
        if(value.password != value.confirmPassword){
            throw new BadRequestException("Password and Confirm Password do not match");
        }
        return value;
    }
}