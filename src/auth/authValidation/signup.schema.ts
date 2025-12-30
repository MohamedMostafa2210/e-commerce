import z from "zod";

export const signupSchema = z.object({
    firstName: z.string().nonempty("First Name is required"),
    lastName: z.string().nonempty("Last Name is required"),
    email: z.email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z.string().min(8, "Confirm Password must be at least 8 characters long"),
    phoneNumber: z.string().nonempty("Phone Number is required"),
    age: z.number().min(10, "Age must be at least 10"),
    gender: z.string().nonempty("Gender is required"),
}).superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
        ctx.addIssue({
            code: "custom",
            message: "Password and Confirm Password do not match",
            path: ["password", "confirmPassword"],
        });
    }
});