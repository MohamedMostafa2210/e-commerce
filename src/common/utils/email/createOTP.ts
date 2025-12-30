import { BadRequestException, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { customAlphabet } from 'nanoid';
import { OTP_TYPE_Enum } from 'src/db/models/otp.model';
import { OTPRepo } from 'src/db/repo/otp.repo';
import { compareHash, createHash } from '../security/hash';

@Injectable()
export class OTPService {
  constructor(private readonly otpRepo: OTPRepo) {}
  async createOTP({
    type = OTP_TYPE_Enum.VERIFY_EMAIL,
    userId,
  }: {
    type?: OTP_TYPE_Enum;
    userId: Types.ObjectId;
  }) {
    const nanoid = customAlphabet('1234567890', 6);
    const otp = nanoid();
    const otpExists = await this.otpRepo.findOne({
      filter: {
        userId,
        type,
      },
    });

    if (otpExists && otpExists.expireIn > new Date(Date.now())) {
      throw new BadRequestException(
        'An active OTP already exists for this user.',
      );
    }

    if (!otpExists) {
      await this.otpRepo.create({
        data: {
          userId,
          type,
          expireIn: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes from now
          otp: await createHash(otp),
        },
      });

      return otp;
    } else {
      otpExists.otp = await createHash(otp);
      otpExists.expireIn = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
      return otp;
    }
  }

  async verifyOTP({
    userId,
    otp,
    type}:{
      userId: Types.ObjectId;
      otp: string;
      type: OTP_TYPE_Enum;
    }){
      const otpExists = await this.otpRepo.findOne({
        filter: {
          userId,
          type,
        },
      });

      if (!otpExists) {
        throw new BadRequestException('OTP not found');
      }

      if (otpExists.expireIn < new Date(Date.now())) {
        throw new BadRequestException('OTP has expired');
      }

      const isMatch = await compareHash(otp, otpExists.otp);
      if (!isMatch) {
        throw new BadRequestException('Invalid OTP');
      }

      await otpExists.deleteOne();


      return {
        message: 'OTP verified successfully',
      };
    }
  }