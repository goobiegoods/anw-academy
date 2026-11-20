export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="anw-starfield flex min-h-screen items-center justify-center px-4 py-12 font-sans text-parchment">
      {children}
    </div>
  );
}
