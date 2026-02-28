"use client";

import { signInAction, SignInState } from "@/app/actions/auth";
import ErrorMessage from "@/components/custom/error-message";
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

const initialState: SignInState = {
  errors: {},
  message: undefined,
  values: undefined,
};

export default function SignUpPage() {
  const [togglePass, setTogglePass] = useState(false);
  const [state, formAction, isPending] = useActionState(
    signInAction,
    initialState,
  );

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-teal-950">
      <form
        action={formAction}
        className="border-2 px-8 py-4 border-teal-500 rounded bg-black/90"
      >
        <FieldSet className="text-white">
          <FieldLegend className="text-teal-500 text-center">
            Sign in to your account
          </FieldLegend>
          <FieldDescription className="text-center">
            Sign in to continue.
          </FieldDescription>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="example@minegame.com"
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
            <ErrorMessage message={state.errors?.password} />
          </Field>
          <Field orientation={"horizontal"}>
            <Button
              type={"submit"}
              formNoValidate
              className="w-full"
              disabled={isPending}
            >
              {isPending ? "Signing in..." : "Sign In"}
            </Button>
          </Field>
          <div className="text-center mt-5 text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-teal-500 hover:text-teal-400 font-medium transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </FieldSet>
      </form>
    </div>
  );
}
