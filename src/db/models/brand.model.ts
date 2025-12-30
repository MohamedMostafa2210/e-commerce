import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { User } from "./user.model";
import slugify from "slugify";


@Schema()
export class Brand{

    @Prop({
        type: String,
        required: true,
        unique: true,
        set: function(value: string){
            this.set({
                slug: slugify(value, {lower: true}),                
            })
            return value;
        }
    })
    name: string;

    @Prop({
        type: String,
        required: true,
        unique: true,
    })
    slug: string;

    
    @Prop({
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: User.name,
    })
    createdBy: mongoose.Types.ObjectId;

    @Prop({
        type: String,
    })
    image: string;
}


export const BrandSchema = SchemaFactory.createForClass(Brand);
export const BrandModel =  MongooseModule.forFeature([
    {
        name: Brand.name,
        schema: BrandSchema,
    },
]);
export type BrandDucument = HydratedDocument<Brand>;