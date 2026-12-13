"use client";
import React, { useState } from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const registerSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("please enter a valid email"),

  username: z.string().min(2, "Username is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  firstName: z.string().min(2, "First Name is required"),
  lastName: z.string().min(2, "Last Name is required"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      firstName: "",
      lastName: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setError("");
    setSuccess("");

    console.log(data);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const text = await response.text();
        const result = text ? JSON.parse(text) : {};
        setError(result.message || "Registration failed");
      } else {
        setSuccess("Success");
      }
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unexpected error occurred",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-slate-50 shadow-md rounded px-8 pt-6 pb-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-500 mb-4">{success}</p>}

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="space-y-8"
        >
          <FieldSet className="w-full max-w-xs">
            <FieldGroup>
              <div className="grid grid-cols-2 gap-4">
                <Field data-invalid={!!form.formState.errors.firstName}>
                  <FieldLabel htmlFor="firstname">First Name</FieldLabel>

                  <FieldError errors={[form.formState.errors.firstName]} />
                  <Input
                    id="firstname"
                    type="text"
                    placeholder="max"
                    {...form.register("firstName")}
                  />
                </Field>
                <Field data-invalid={!!form.formState.errors.lastName}>
                  <FieldLabel htmlFor="lastname">last Name</FieldLabel>

                  <FieldError errors={[form.formState.errors.lastName]} />
                  <Input
                    id="lastname"
                    type="text"
                    placeholder="leiter"
                    {...form.register("lastName")}
                  />
                </Field>
              </div>
              <Field data-invalid={!!form.formState.errors.username}>
                <FieldLabel htmlFor="username">Username</FieldLabel>

                <FieldError errors={[form.formState.errors.username]} />
                <Input
                  id="username"
                  type="text"
                  placeholder="username"
                  {...form.register("username")}
                />
              </Field>
              <Field data-invalid={!!form.formState.errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>

                <FieldError errors={[form.formState.errors.email]} />
                <Input
                  id="email"
                  type="email"
                  placeholder="maxleiter@example.com"
                  {...form.register("email")}
                />
              </Field>
              <Field data-invalid={!!form.formState.errors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>

                <FieldError errors={[form.formState.errors.password]} />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  {...form.register("password")}
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <div className="flex flex-row items-center justify-between">
            <Button type="submit">Register</Button>

            <Link
              href="/login"
              className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
