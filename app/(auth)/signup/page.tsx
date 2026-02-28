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
    <>
      <div className="w-screen h-screen flex items-center justify-center bg-teal-950">
        <form
          action={formAction}
          className="border-2 px-8 py-4 border-teal-500 rounded bg-black/90"
        >
          <FieldSet className="text-white">
            <FieldLegend className="text-teal-500 text-center">
              Create an account
            </FieldLegend>
            {/* <FieldDescription>Create an account.</FieldDescription> */}
            <Field>
              <FieldLabel htmlFor="name">Username</FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="David"
                defaultValue={state.values?.name ?? ""}
                aria-describedby="username-error"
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
              />
              <ErrorMessage message={state.errors?.email} />
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="password"
                  name="password"
                  type={togglePass ? "text" : "password"}
                  defaultValue={state.values?.password ?? ""}
                />
                <InputGroupAddon align={"inline-end"}>
                  <InputGroupButton
                    type={"button"}
                    onClick={() => setTogglePass((prev) => !prev)}
                  >
                    {togglePass ? <Eye /> : <EyeClosed />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              <ErrorMessage message={state?.errors?.password} />
              <ErrorMessage
                message={state.message}
                className="mt-3 text-center"
              />
            </Field>
            <Field orientation={"horizontal"}>
              <Button
                type={"submit"}
                formNoValidate
                className="w-full"
                disabled={isPending}
              >
                {isPending ? "Signing up..." : "Sign Up"}
              </Button>
            </Field>
            <div className="text-center mt-5 text-sm  text-gray-400">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="text-teal-500 hover:text-teal-400 font-medium transition-colors"
              >
                Sign In
              </Link>
            </div>
            <Field>
              <Turnstile />
            </Field>
          </FieldSet>
        </form>
      </div>
      <script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        async
        defer
      ></script>
    </>
  );
}
