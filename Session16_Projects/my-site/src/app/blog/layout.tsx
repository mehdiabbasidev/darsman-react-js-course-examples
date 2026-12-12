export default function DashboardLayout({
  children, 
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{background:"#f1f1f1", padding:30}}>
      <h1>Blog Layout</h1>
      {children}
    </div>
  );
}
