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
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-slate-950 via-black to-teal-950 px-4">
      <form
        action={formAction}
        className="w-full max-w-md rounded-2xl border border-teal-500/20 bg-black/70 backdrop-blur-md px-10 py-10 shadow-2xl shadow-teal-900/20"
      >
        <FieldSet className="text-white">
          <div className="text-center space-y-2">
            <FieldLegend className="text-2xl font-semibold text-teal-400">
              Welcome back
            </FieldLegend>
            <FieldDescription className="text-gray-400 text-sm">
              Sign in to your Finman account to continue
            </FieldDescription>
            {state?.message && <ErrorMessage message={state.message} />}
          </div>

          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="example@finman.app"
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
            <ErrorMessage message={state.errors?.password} />
          </Field>

          <Field orientation="horizontal">
            <Button
              type="submit"
              formNoValidate
              disabled={isPending}
              className="w-full mt-1 bg-teal-600 hover:bg-teal-500 text-white font-medium shadow-lg shadow-teal-900/40 transition-all"
            >
              {isPending ? "Signing in..." : "Sign In"}
            </Button>
          </Field>

          <div className="text-center pt-3 text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-teal-400 hover:text-teal-300 font-medium transition-colors"
            >
              Create one
            </Link>
          </div>
        </FieldSet>
      </form>
    </div>
  );
}
