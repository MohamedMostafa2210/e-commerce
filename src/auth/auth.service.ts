import { BadRequestException, Injectable, Query } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Request } from 'express';
import { Model } from 'mongoose';
import { Subject } from 'rxjs';
import { OTPService } from 'src/common/utils/email/createOTP';
import {
  EMAIL_EVENTS_Enum,
  emailEvent,
} from 'src/common/utils/email/email.events';
import { template } from 'src/common/utils/email/generateHTML';
import { compareHash, createHash } from 'src/common/utils/security/hash';
import { JwtService } from 'src/common/utils/security/token';
import { OTP_TYPE_Enum } from 'src/db/models/otp.model';
import { User, UserModel } from 'src/db/models/user.model';
import { UserRepo } from 'src/db/repo/user.repo';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepo: UserRepo,
    private readonly otpService: OTPService,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(data: User) {
    const { firstName, lastName, email, password, age, phoneNumber, gender } =
      data;
    const emailExist = await this.userRepo.findByEmail(email);
    if (emailExist) throw new BadRequestException('Email already exists');
    const user = await this.userRepo.create({
      data: {
        firstName,
        lastName,
        email,
        password: await createHash(password),
        age,
        phoneNumber,
        gender,
      },
    });

    const otp = await this.otpService.createOTP({
      userId: user._id,
      type: OTP_TYPE_Enum.VERIFY_EMAIL,
    });

    const html = template({
      otp: otp,
      name: firstName,
      subject: 'Email Verification',
    });
    emailEvent.publish(EMAIL_EVENTS_Enum.VERIFY_EMAIL, {
      to: email,
      subject: 'Verify your email',
      html,
    });

    return {data: user};
  }

  async confirmEmail({ email, otp }: { email: string; otp: string }) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    await this.otpService.verifyOTP({
      userId: user._id,
      otp,
      type: OTP_TYPE_Enum.VERIFY_EMAIL,
    });

    user.isEmailVerified = true;
    await user.save();

    return { message: 'Email verified successfully' };
  }

  async resendOTP(email: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    if (user.isEmailVerified) {
      throw new BadRequestException('Email is already verified');
    }

    const otp = await this.otpService.createOTP({
      userId: user._id,
      type: OTP_TYPE_Enum.VERIFY_EMAIL,
    });

    const html = template({
      otp: otp,
      name: user.firstName,
      subject: 'Resend Email Verification',
    });
    emailEvent.publish(EMAIL_EVENTS_Enum.VERIFY_EMAIL, {
      to: email,
      subject: 'Resend Verify your email',
      html,
    });
    return { message: 'OTP resent successfully' };
  }

  async login({ email, password }: { email: string; password: string }) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new BadRequestException('Invalid credentials');
    }

    const isMatch = await compareHash(password, user.password);
    if (!isMatch) {
      throw new BadRequestException('Invalid credentials');
    }

    const payload = {
        _id: user._id,
        email: user.email,
    }
    const token = this.jwtService.signToken({
        payload,
        options:{
            expiresIn: '15 m',
            secret: process.env.JWT_SECRET_KEY,
        }
    })

    return { data: {token: token} };

  }  

}
