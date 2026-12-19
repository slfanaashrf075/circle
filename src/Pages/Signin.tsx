import { addToast, Button, Input } from "@heroui/react";
import { EyeFilledIcon } from "../Components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../Components/icons/EyeSlashFilledIcon";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { scehma } from "../schemas/signinSchema";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { authContext } from "../contexts/auth-context";
import type { z } from "zod";

type SigninFormValues = z.infer<typeof scehma>;

interface ApiErrorResponse {
  message?: string;
}

export default function Signin() {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(authContext);
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<SigninFormValues>({
    defaultValues: {
      email: "Silvana2026@gmail.com",
      password: "Silvana@123",
    },
    resolver: zodResolver(scehma),
  });

  function handleSignIn(data: SigninFormValues) {
    setIsLoading(true);

    axios
      .post("https://route-posts.routemisr.com/users/signin", data)
      .then((res) => {
        addToast({
          title: "success",
          description: <p className="capitalize"> {res.data.message}</p>,
          color: "success",
        });
        localStorage.setItem("token", res.data.data.token);
        setIsAuthenticated(true);
        navigate("/");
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
      <h1 className="text-center text-3xl font-bold">Signin</h1>
      <form onSubmit={handleSubmit(handleSignIn)} className="grid gap-6">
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

        <Button isLoading={isLoading} type="submit" color="primary">
          Signin
        </Button>
      </form>
    </div>
  );
}
