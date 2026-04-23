export default function LettersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen w-full">
      <div className="container mx-auto px-4 py-16 sm:py-24">{children}</div>
    </main>
  );
}
