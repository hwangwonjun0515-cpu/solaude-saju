"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { House, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ScrollToTopButton } from "@/components/scroll-to-top-button";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { LOGGED_OUT, useAuthStore } from "@/stores/auth-store";

// 단독 실행용 공통 틀: Solaude의 site-layout에서 사주와 관계없는 메뉴를 뺀 것 (합칠 때 옮기지 않는다)
// 가운데 화면의 폭이 Solaude와 같게 보이도록 좌우 10rem 칸은 비워 둔다
export function SiteLayout({ children }: { children: ReactNode }) {
  const email = useAuthStore((state) => state.email);
  const setUser = useAuthStore((state) => state.setUser);
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  function toggleDark() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }

  async function logout() {
    setLoggingOut(true);
    try {
      await api("/logout", {});
      router.replace("/");
      setUser(LOGGED_OUT);
    } catch (error) {
      alert(error instanceof Error ? error.message : "로그아웃 오류");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="grid min-h-svh grid-cols-1 gap-6 bg-background p-6 font-sans md:grid-cols-[10rem_1fr_10rem] md:grid-rows-[auto_1fr] md:p-8">
      <nav aria-label="사이트" className="grid grid-cols-1 gap-6 md:col-span-3 md:grid-cols-subgrid">
        <Link href="/" className="flex h-10 items-center gap-2 text-xl font-semibold whitespace-nowrap md:justify-center">
          <House className="size-7" aria-hidden />
          Solaude
        </Link>
        <h1 className="text-center text-3xl font-bold tracking-tight">
          <Link href="/">사주풀이</Link>
        </h1>
        <div className="flex h-10 items-center justify-end gap-2">
          {email ? (
            <Button variant="outline" size="sm" onClick={logout} disabled={loggingOut}>
              {loggingOut ? "로그아웃 중…" : "로그아웃"}
            </Button>
          ) : (
            <Button asChild variant="outline" size="sm">
              <Link href="/login">로그인</Link>
            </Button>
          )}
          <Button variant="outline" size="icon-lg" aria-label="라이트·다크 모드 바꾸기" onClick={toggleDark}>
            <Moon className="size-6 dark:hidden" aria-hidden />
            <Sun className="hidden size-6 dark:block" aria-hidden />
          </Button>
        </div>
      </nav>

      <div className="flex min-w-0 flex-col md:col-start-2">{children}</div>

      <ScrollToTopButton />
    </div>
  );
}
