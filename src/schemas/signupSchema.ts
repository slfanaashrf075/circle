import { calculateAge } from "../Pages/helpers/date";
import * as zod from "zod"
 export const scehma = zod.object({
  name: zod
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(20, "Name must be at most 20 characters"),

  email: zod
    .string()
    .nonempty("Email is required")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/,
      "Enter valid email",
    ),

  dateOfBirth: zod
    .string()
    .nonempty("Date of birth is required")
    .refine((date) => {
      const age = calculateAge(date);
      return age >= 18;
    }, "Age must be at least 18 years"),

  gender: zod
    .string()
    .nonempty("Gender is required")
    .regex(/^(male|female)$/, "Gender must be Male or Female"),

  password: zod
    .string()
    .nonempty("Password is required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.",
    ),

  rePassword: zod.string().nonempty("Confirm password is required"),
})
.refine((data) => {
  return(
     data.password == data.rePassword
  );
},
{error: "password and confirm password must match", path: ["rePassword"] },
);


