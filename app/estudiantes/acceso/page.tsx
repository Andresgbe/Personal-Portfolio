import { Suspense } from "react";
import { StudentAuthForm } from "@/components/sections/student-auth-form";

export default function StudentAuthPage() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-bg" />}>
      <StudentAuthForm />
    </Suspense>
  );
}
