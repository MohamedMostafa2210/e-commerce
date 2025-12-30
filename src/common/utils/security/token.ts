import { Injectable } from '@nestjs/common';
import { JwtService as JWT, JwtSignOptions, JwtVerifyOptions } from '@nestjs/jwt';

@Injectable()
export class JwtService {
  constructor(private readonly jwtService: JWT) {}

  signToken({ payload, options }: { payload: any; options?: JwtSignOptions }) {
    const token = this.jwtService.sign(payload, options || {});
    return token;
  }
  verifyToken({token, options}:{token:string, options:JwtVerifyOptions}) {
        const result =  this.jwtService.verify(token, options);
        return result;
  }
}
