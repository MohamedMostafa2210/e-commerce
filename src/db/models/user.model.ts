import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export enum Gender {
    MALE = "male",
    FEMALE = "female",
}

@Schema({
    timestamps: true,
})

export class User {
    @Prop({
        type: String,
        required: true,
    })
    firstName: string

    @Prop({
        type: String,
        required: true,
    })
    lastName: string
    
    @Prop({
        type: String,
        required: true,
        unique: true,
    })
    email: string
    
    @Prop({
        type: String,
        required: true,
    })
    password: string

    
    @Prop({
        type: String,
        required: true,
        default: Gender.MALE,
    })
    gender: Gender
    

    @Prop({
        type: String,
        required: true,
        unique: true,
    })
    phoneNumber: string
    
    
    @Prop({
        type: Number,
        required: true,
    })
    age: number;

    @Prop({
        type: Boolean,
        default: false,
    })
    isEmailVerified: boolean;

}

export const UserSchema = SchemaFactory.createForClass(User);

export const UserModel = MongooseModule.forFeature([
    {
        name: User.name,
        schema: UserSchema,
    }
]);
