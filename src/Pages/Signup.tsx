import { addToast, Button, Input, Select, SelectItem } from "@heroui/react";
import { EyeFilledIcon } from "../Components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../Components/icons/EyeSlashFilledIcon";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { scehma } from "../schemas/signupSchema";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import type { z } from "zod";

type SignupFormValues = z.infer<typeof scehma>;

interface ApiErrorResponse {
  message?: string;
}

export default function Signup() {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    control,
    formState: { errors },
  } = useForm<SignupFormValues>({
    defaultValues: {
      name: "Silvana",
      email: "Silvana2026@gmail.com",
      dateOfBirth: "2000-01-01",
      gender: "male",
      password: "Silvana@123",
      rePassword: "Silvana@123",
    },
    resolver: zodResolver(scehma),
  });

  function handleSignup(data: SignupFormValues) {
    setIsLoading(true);
    axios
      .post("https://route-posts.routemisr.com/users/signup", data)
      .then((res) => {
        addToast({
          title: "success",
          description: <p className="capitalize"> {res.data.message}</p>,
          color: "success",
        });
        navigate("/auth/signin");
      })
      .catch((err: AxiosError<ApiErrorResponse>) => {
        if (err.response) {
          addToast({
            title: "Error",
            description: <p className="capitalize">{err.response.data.message}</p>,
            color: "danger",
          });
        } else {
          addToast({
            title: "Error",
            description: <p className="capitalize">{err.message}</p>,
            color: "danger",
          });
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="grid gap-6">
      <h1 className="text-center text-3xl font-bold">Signup</h1>
      <form onSubmit={handleSubmit(handleSignup)} className="grid gap-6">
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
          placeholder="your-email@example.com"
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

        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <Select
              label="Gender"
              labelPlacement="outside-top"
              placeholder="Select your gender"
              isRequired
              validationBehavior="aria"
              selectedKeys={field.value ? [field.value] : []}
              onSelectionChange={(keys) => {
                const value = Array.from(keys)[0];
                if (typeof value === "string") field.onChange(value);
              }}
              classNames={{
                label: "text-blak",
                trigger: "bg-[#D8D2E8] border border-[#C4B8DD]",
                value: "text-white",
              }}
              isInvalid={!!errors.gender?.message}
              errorMessage={errors.gender?.message}
            >
              <SelectItem key="male">male</SelectItem>
              <SelectItem key="female">female</SelectItem>
            </Select>
          )}
        />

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
          endContent={
            <button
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
            </button>
          }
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
          endContent={
            <button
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
            </button>
          }
          {...register("rePassword")}
          isInvalid={!!errors.rePassword?.message}
          errorMessage={errors.rePassword?.message}
        />
        <Button isLoading={isLoading} type="submit" color="primary">
          Signup
        </Button>
      </form>
    </div>
  );
}
