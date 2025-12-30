import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { User } from "./user.model";

export enum OTP_TYPE_Enum {
    VERIFY_EMAIL = "VERIFY_EMAIL",
    RESET_PASSWORD = "RESET_PASSWORD",
}

@Schema({
    timestamps:true,
})

export class OTP {
    @Prop({
        type: Types.ObjectId,
        required: true,
        ref: User.name,
    })
    userId: Types.ObjectId;


    @Prop({
        type: String,
        required:true
    })
    otp: string;
    
    @Prop({
        type: String,
        required:true,
        enum: Object.values(OTP_TYPE_Enum),
    })
    type: OTP_TYPE_Enum;

    @Prop({
        type: Date,
        required:true,
        default: () => new Date(Date.now() + 10 * 60 * 1000), // 10 minutes from now
    })
    expireIn: Date;
}

export type OTPdocument = HydratedDocument<OTP>;
export const OTPschema = SchemaFactory.createForClass(OTP);
OTPschema.index({
    userId:1, 
    type:1
}, 
{
    unique:true
});
export const OTPModel = MongooseModule.forFeature([
    {
        name: OTP.name,
        schema: OTPschema,
    }
]);
