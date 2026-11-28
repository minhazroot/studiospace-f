
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="container-page py-24">Loading…</div>}>
      <AuthForm mode="login" />
    </Suspense>
  );
}
