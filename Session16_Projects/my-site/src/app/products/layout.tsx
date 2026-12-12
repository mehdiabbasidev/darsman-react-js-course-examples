export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
    <h1>Products Layout</h1>
    <div>{children}</div>
    </>
  );
}
