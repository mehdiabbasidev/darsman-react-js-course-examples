export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h3 style={{ color: "green" }}>Template in Dashboard</h3>
      {children}
    </div>
  );
}
