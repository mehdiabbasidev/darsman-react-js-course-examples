export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 style={{ color: "blue" }}>Template in Home Page</h2>
      {children}
    </div>
  );
}
