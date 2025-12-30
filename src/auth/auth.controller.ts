import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseBoolPipe, UsePipes, ValidationPipe, UseGuards, Req, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { signupSchema } from './authValidation/signup.schema';
import { ZodPipe } from 'src/common/pipes/zod.pipe';
import { User } from 'src/db/models/user.model';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @Post('signup')
  @UsePipes(new ZodPipe(signupSchema))
  async signup(@Body() body: any){
    return  await this.authService.signUp(body);
  }


  @Post('confirm-email')
  async confirmEmail(@Body() body: {email: string, otp: string}){
    return await this.authService.confirmEmail(body);
  }

  @Post('resend-otp')
  async resendOTP(@Body() body: { email: string }) {
    return await this.authService.resendOTP(body.email);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return await this.authService.login(body);
  }

  @Get("me")
  @UseGuards(AuthGuard)
  async me(@Req() {user}) {
    return {data: user};
  }
}
