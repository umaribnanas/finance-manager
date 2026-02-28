"use client";

import { signUpAction, SignUpState } from "@/app/actions/auth";
import ErrorMessage from "@/components/custom/error-message";
import Turnstile from "@/components/custom/turnstile";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Eye, EyeClosed } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";

const initialState: SignUpState = {
  errors: {},
  message: undefined,
  values: undefined,
};

export default function SignUpPage() {
  const [togglePass, setTogglePass] = useState(false);
  const [state, formAction, isPending] = useActionState(
    signUpAction,
    initialState,
  );

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-teal-950 via-black to-teal-900 px-4">
      <form
        action={formAction}
        className="w-full max-w-md rounded-2xl border border-teal-800/40 bg-black/70 backdrop-blur-md shadow-2xl shadow-teal-900/30 px-8 py-8"
      >
        <FieldSet className="text-white">
          <div className="space-y-2 text-center">
            <FieldLegend className="text-2xl font-semibold text-teal-400">
              Create your account
            </FieldLegend>
            <FieldDescription className="text-sm text-gray-400">
              Start tracking your finances in minutes
            </FieldDescription>
          </div>

          <Field>
            <FieldLabel htmlFor="name">Username</FieldLabel>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="David"
              defaultValue={state.values?.name ?? ""}
              aria-describedby="username-error"
              className="bg-black/60 border-teal-900 focus:border-teal-500 focus:ring-teal-500"
            />
            <ErrorMessage id="username-error" message={state.errors?.name} />
          </Field>

          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="email@example.com"
              defaultValue={state.values?.email ?? ""}
              className="bg-black/60 border-teal-900 focus:border-teal-500 focus:ring-teal-500"
            />
            <ErrorMessage message={state.errors?.email} />
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <InputGroup className="bg-black/60 border-teal-900 focus:border-teal-500 focus:ring-teal-500">
              <InputGroupInput
                id="password"
                name="password"
                type={togglePass ? "text" : "password"}
                defaultValue={state.values?.password ?? ""}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  variant={"link"}
                  onClick={() => setTogglePass((prev) => !prev)}
                  className="text-gray-400 hover:text-teal-400"
                >
                  {togglePass ? <Eye /> : <EyeClosed />}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <ErrorMessage message={state?.errors?.password} />
            <ErrorMessage
              message={state.message}
              className="mt-2 text-center"
            />
          </Field>

          <Field orientation="horizontal">
            <Button
              type="submit"
              formNoValidate
              disabled={isPending}
              className="w-full bg-teal-600 hover:bg-teal-500 text-white font-medium shadow-lg shadow-teal-900/40 transition-all"
            >
              {isPending ? "Creating account..." : "Create account"}
            </Button>
          </Field>

          <div className="text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="text-teal-400 hover:text-teal-300 font-medium transition-colors"
            >
              Sign in
            </Link>
          </div>

          <Field>
            <Turnstile />
          </Field>
        </FieldSet>
      </form>
    </div>
  );
}
