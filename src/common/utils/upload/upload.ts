import { diskStorage } from "multer";

export const storage = (path = "general")=>{
    return diskStorage({
                filename: (req, file, cb) => {
                    const uniqueSuffix = Date.now() + '-' + file.originalname;
                    cb(null, uniqueSuffix);
                },
                destination: `./uploads/${path}`
            })

}