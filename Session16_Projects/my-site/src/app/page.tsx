import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Description of home page",
};

export default function Home() {
  return (
    <div style={{background:"#f1f1f1",padding:10}}>
      <h3>Home Page</h3>
    </div>
  );
}
