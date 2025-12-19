import { LoginForm } from "../auth/components/login-form";
import { Logo } from "~/assets/logo";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Left side - Login Form */}
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md">
              <Logo className="size-5" />
            </div>
            MycoDash
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>

      {/* Right side - Very Simple */}
      <div className="bg-muted relative hidden lg:block">
        {/* Minimal pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Content */}
        <div className="relative flex h-full items-center justify-center p-12">
          <div className="max-w-md space-y-8">
            {/* Header */}
            <div className="space-y-3">
              <h2 className="text-foreground text-2xl font-semibold">
                Usaha Jamur Tiram Bu Tiyah
              </h2>
              <p className="text-muted-foreground">
                Sistem manajemen produk dan transaksi untuk admin dan mitra
                usaha.
              </p>
            </div>

            {/* Divider */}
            <div className="bg-border h-px" />

            {/* Info boxes */}
            <div className="space-y-3">
              <div className="border-border bg-background/60 flex items-start gap-3 rounded-lg border p-4 backdrop-blur-sm">
                <svg
                  className="text-primary mt-0.5 size-5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
                <div className="space-y-1">
                  <p className="text-foreground text-sm font-medium">
                    Kelola Produk & Stok
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Update harga dan ketersediaan jamur
                  </p>
                </div>
              </div>

              <div className="border-border bg-background/60 flex items-start gap-3 rounded-lg border p-4 backdrop-blur-sm">
                <svg
                  className="text-primary mt-0.5 size-5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  />
                </svg>
                <div className="space-y-1">
                  <p className="text-foreground text-sm font-medium">
                    Catat Transaksi
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Riwayat penjualan dan pesanan
                  </p>
                </div>
              </div>
            </div>

            {/* Footer note */}
            <div className="bg-muted rounded-lg p-4">
              <p className="text-muted-foreground text-xs">
                💡 Untuk bantuan teknis atau pertanyaan, hubungi admin sistem.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
