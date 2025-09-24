import Navbar from "./components/Navbar";
import CartList from "./components/CartList";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-100 to-amber-50 p-4">
      <Navbar />
      <CartList />
    </main>
  );
}
