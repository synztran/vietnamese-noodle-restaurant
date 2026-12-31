"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") ?? "/staff/orders";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const usernameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error ?? "Đăng nhập thất bại");
        return;
      }

      router.push(from);
      router.refresh();
    } catch {
      setError("Lỗi mạng. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#fffbf4] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md md:max-w-3xl bg-white border border-[#e6dcc8] rounded-3xl shadow-sm overflow-hidden md:grid md:grid-cols-12">
        {/* Brand Panel */}
        <div className="md:col-span-5 bg-[#0f2e24] text-[#fffbf4] p-7 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex items-center md:flex-col md:items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#f2c56b] text-[#0f2e24] flex items-center justify-center font-headline font-bold text-2xl shrink-0">
              梅
            </div>
            <div>
              <h1 className="font-headline italic font-bold text-xl md:text-2xl text-[#f2c56b] leading-tight">
                Hủ Tiếu
              </h1>
              <p className="font-headline italic font-bold text-xl md:text-2xl text-[#fffbf4] leading-tight">
                Ngọc Mai
              </p>
              <p className="text-[11px] font-label uppercase tracking-widest text-[#fffbf4]/65 mt-1">
                Bến Tre · Since 2013
              </p>
            </div>
          </div>

          <div className="hidden md:block pt-5 border-t border-white/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#f2c56b]">
              Quầy thu ngân &amp; bếp
            </p>
            <p className="text-sm text-[#fffbf4]/75 mt-1">
              Hệ thống nhận món &amp; điều phối đơn nội bộ quán chị Mai.
            </p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="md:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
          <div className="mb-7">
            <h2 className="font-headline text-2xl font-bold text-[#0f2e24]">
              Đăng nhập
            </h2>
            <p className="text-sm text-[#5c554c] mt-1">
              Nhân viên &amp; Chủ quán
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-[#b91c1c]/30 text-[#b91c1c] rounded-xl px-4 py-3 text-sm font-medium">
                {error}
              </div>
            )}

            {/* Username */}
            <div>
              <label className="font-label text-xs uppercase tracking-wider text-[#5c554c] font-bold block mb-2">
                Tên đăng nhập
              </label>
              <input
                ref={usernameRef}
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full min-h-[48px] bg-[#fffbf4] border border-[#e6dcc8] focus:border-[#0f2e24] focus:bg-white rounded-xl px-4 text-base font-medium text-[#1a1816] transition-colors outline-none"
                placeholder="Nhập tên đăng nhập"
              />
            </div>

            {/* Password */}
            <div>
              <label className="font-label text-xs uppercase tracking-wider text-[#5c554c] font-bold block mb-2">
                Mật khẩu
              </label>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full min-h-[48px] bg-[#fffbf4] border border-[#e6dcc8] focus:border-[#0f2e24] focus:bg-white rounded-xl px-4 text-base font-medium text-[#1a1816] transition-colors outline-none"
                placeholder="Nhập mật khẩu"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[52px] rounded-xl bg-[#0f2e24] hover:bg-[#174335] text-[#f2c56b] font-bold text-base tracking-wide active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Đang xác thực…
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[20px]">lock_open</span>
                  Đăng nhập
                </>
              )}
            </button>
          </form>

          <p className="text-center text-[#5c554c] text-xs mt-7">
            <a href="/" className="hover:text-[#0f2e24] font-semibold transition-colors">
              ← Về trang chủ
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
