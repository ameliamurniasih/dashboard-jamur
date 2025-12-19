"use client";

import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginSchema } from "../data/schema";
import { login } from "~/app/actions/auth-action";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PasswordInput } from "~/components/password-input";
import { Spinner } from "~/components/ui/spinner";

type LoginFormProps = React.ComponentProps<"form"> & {};

export function LoginForm({ className, ...props }: LoginFormProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginSchema) {
    try {
      await login(data.email, data.password);

      toast.success("Login berhasil");

      router.push("/");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Email atau password salah",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("flex flex-col gap-6 -mt-8", className)}
      {...props}
    >
      <FieldGroup className="gap-4">
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Masuk ke akun Anda</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Masukkan email Anda di bawah untuk masuk ke akun Anda
          </p>
        </div>

        {/* Email */}
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="example@mail.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-destructive text-sm">{errors.email.message}</p>
          )}
        </Field>

        {/* Password */}
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput
            id="password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-destructive text-sm">
              {errors.password.message}
            </p>
          )}
        </Field>
      </FieldGroup>
      <Field>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2"
        >
          {isSubmitting && <Spinner className="h-4 w-4" />}
          <span>{isSubmitting ? "Memproses..." : "Masuk"}</span>
        </Button>
      </Field>
    </form>
  );
}
