import * as yup from "yup";
export const registerSchema = yup.object({
    fullName: yup.string().required("this input must be filled")
    .min(3, "your name must be more than 3 charecters"),

    email: yup.string().required("email is requires").email("please enter a valid email"),

    password: yup.string()
    .required("password is required")
    .min(8 , "password must be at least 8 characters")
    .matches(/[0-9]/, "password must contain at least one number"),

    confirmPassword: yup.string().required("confirm password is required")
    .oneOf([yup.ref("password")], "password do not match"),

})