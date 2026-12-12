 import { addToast, Button, Input, Select, SelectItem } from "@heroui/react"

import { EyeFilledIcon } from "../Components/icons/EyeFilledIcon"
import { EyeSlashFilledIcon } from "../Components/icons/EyeSlashFilledIcon"

import { useState } from "react";
import { useForm } from "react-hook-form";

import {zodResolver} from "@hookform/resolvers/zod"
import { scehma } from "../schemas/signupSchema";
import axios from "axios";
import { useNavigate } from "react-router-dom";







export default function Signup () {
// const [successMsg, setsuccessMsg] = useState("");
//   const [erroMsg, setErroMsg] = useState("");


 const [isVisible, setIsVisible] =useState(false);
 const toggleVisibility = () => setIsVisible(!isVisible);
const [isLoading, setIsLoading] = useState(false)
 const navigate = useNavigate()
 const { handleSubmit, register, formState: {errors},
 
getValues
} = useForm({
   defaultValues:{
     name: "Silvana",
     email: "Silvana2026@gmail.com",
     dateOfBirth: "2000-01-01",
     gender: "male",
     password: "Silvana@123",
 rePassword: "Silvana@123",

   },
   resolver:zodResolver(scehma),
 });

 function handleSignup(date: any){
 setIsLoading(true);
// setErroMsg("")
// setsuccessMsg("")
 axios.post("https://route-posts.routemisr.com/users/signup", date)
  .then((res) =>{
//  setsuccessMsg(res.data.message);
 addToast({
              title: "success",
              description: <p className="capitalize"> {res.data.message}</p>,
              color: "success",
            })
navigate("/auth/signin");
 })
 .catch((err) =>{
if (err.response ) {
// setErroMsg (err.response.data.message);
addToast({
              title: "Error",
              description: <p className="capitalize">{err.response.data.message }</p>,
              color: "danger",
            })

}else{
//  setErroMsg (err.message);
 addToast({
              title: "Error",
              description: <p className="capitalize">{err.message}</p> ,
              color: "danger",
            })
}


 })
  .finally(() =>{
setIsLoading(false);
  })
 }







  return (
    <div className="grid gap-6">
      <h1 className="text-center text-3xl font-bold">Signup</h1>
<form onSubmit={handleSubmit(handleSignup, (errors) => console.log(errors))} className="grid gap-6">
        <Input
          label="Name"
          labelPlacement="outside-top"
          classNames={{
          label: "text-blak",
  input: "text-white",
  inputWrapper: "bg-[#D8D2E8] border border-[#C4B8DD]",
          }}
          type="text"
          isRequired
          validationBehavior="aria"
          placeholder="Ex.John"
          {...register("name")}
        isInvalid={!!errors.name?.message}
        errorMessage={errors.name?.message}
        />

        <Input
          label="Email"
          labelPlacement="outside-top"
    classNames={{
  label: "text-blak",
  input: "text-white",
  inputWrapper: "bg-[#D8D2E8] border border-[#C4B8DD]",
}}
          type="email"
          isRequired
         validationBehavior="aria" 
         placeholder="your-emil@example.com"
          
          {...register("email")}
           isInvalid={!!errors.email?.message}
        errorMessage={errors.email?.message}
        />

  <Input
          label="Date of birth"
          labelPlacement="outside-top"
    classNames={{
     label: "text-blak",
  input: "text-white",
  inputWrapper: "bg-[#D8D2E8] border border-[#C4B8DD]",
}}
          type="date"
          isRequired
          validationBehavior="aria"
          {...register("dateOfBirth")}
           isInvalid={!!errors.dateOfBirth?.message}
            errorMessage={errors.dateOfBirth?.message} 
        />

 <Select
  label="Gender"
  labelPlacement="outside-top"
  placeholder="Select your gender"
  isRequired
  validationBehavior="aria"
  classNames={{
     label: "text-blak",
    trigger: "bg-[#D8D2E8] border border-[#C4B8DD]",
    value: "text-white",
   
  }}
  {...register("gender",{
    required: "Gender is required",
    pattern: {
    value: /^(male|female)$/,
     message: "Gender must be male or Female "

    }
  })}
       isInvalid={!!errors.gender?.message}
        errorMessage={errors.gender?.message}      

>
  <SelectItem key="male">male</SelectItem>
  <SelectItem key="female">female</SelectItem>
</Select>
 <Input
 
          label="password"
          placeholder="**"
          labelPlacement="outside-top"
    classNames={{
  label: "text-blak",
  input: "text-white",
  inputWrapper: "bg-[#D8D2E8] border border-[#C4B8DD]",
}}
          type={isVisible ? "text" : "password"}
          isRequired
          validationBehavior="aria"
          endContent={<button
          aria-label="toggle password visibility"
          className="focus:outline-solid outline-transparent"
          type="button"
          onClick={toggleVisibility}
        >
          {isVisible ? (
            <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          ) : (
            <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          )}
        </button>}
        {...register("password")}
          isInvalid={!!errors.password?.message}
        errorMessage={errors.password?.message}
 />
 <Input
          label="Confirm password"
            placeholder="**"
          labelPlacement="outside-top"
    classNames={{
  label: "text-blak",
  input: "text-white",
  inputWrapper: "bg-[#D8D2E8] border border-[#C4B8DD]",
}}
          type={isVisible ? "text" : "password"}
          isRequired
          validationBehavior="aria"
          endContent={<button
          aria-label="toggle password visibility"
          className="focus:outline-solid outline-transparent"
          type="button"
          onClick={toggleVisibility}
        >
          {isVisible ? (
            <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          ) : (
            <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          )}
        </button>}
        {...register("rePassword", {
          required: "confirm password is required",
          validate: (repassword) => {
const password = getValues("password");
return password == repassword || "password and Confirm password must match "
          }
        })}
        isInvalid={!!errors.rePassword?.message}
        errorMessage={errors.rePassword?.message}
        />
<Button isLoading={isLoading} type="submit" color="primary">Signup
</Button>
  {/* {successMsg && <Alert color={"success"} title={successMsg} hideIcon classNames={{title: "capitalize"}} />}

    {erroMsg && <Alert color={"danger"} title={erroMsg} hideIcon classNames={{title: "capitalize"}} />} */}
      </form>


       </div>
  )
}


