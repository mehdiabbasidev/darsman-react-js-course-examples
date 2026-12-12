export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ background: "green", padding: 10, color: "white" }}>
      <h1>Dashboard Layout</h1>
      {children}
    </div>
  );
}
