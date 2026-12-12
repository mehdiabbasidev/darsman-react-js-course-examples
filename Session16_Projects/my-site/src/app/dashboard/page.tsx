"use client";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  return  <div>
    <h2>Dashboard Index</h2>
    <button type="button" onClick={() => router.push("/blog")}>
      Blog
    </button>
  </div>;
}
