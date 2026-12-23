"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth-store";

// 단독 실행용 홈: 로그인하면 사주 관리 화면으로 가는 입구 (Solaude에는 자체 홈이 있어 합칠 때 옮기지 않는다)
export default function HomePage() {
  const email = useAuthStore((state) => state.email);
  const isAdmin = useAuthStore((state) => state.isAdmin);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 rounded-lg border bg-muted p-6 text-center">
      <Image src="/saju-seal.svg" alt="" width={64} height={64} className="size-16" />
      <h2 className="text-xl font-semibold">사주풀이</h2>
      {!email ? (
        <Button asChild>
          <Link href="/login">로그인</Link>
        </Button>
      ) : isAdmin ? (
        <Button asChild>
          <Link href="/admin/saju">사주 관리로 이동</Link>
        </Button>
      ) : (
        <p className="text-sm text-muted-foreground">사주 관리 화면은 관리자 계정만 들어갈 수 있습니다.</p>
      )}
    </main>
  );
}
