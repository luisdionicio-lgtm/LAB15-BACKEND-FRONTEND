"use client";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
export default function Logout() {
  const router = useRouter();
  return (
    <button
      className="icon-button"
      aria-label="Cerrar sesión"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login");
        router.refresh();
      }}
    >
      <Icon name="logout" />
    </button>
  );
}
