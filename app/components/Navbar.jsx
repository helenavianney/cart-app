import Basket from "./Basket";

export default function Navbar() {
  return (
    <nav className="w-full max-w-4xl bg-amber-400 mx-auto mt-4 flex items-center justify-between px-6 py-3 rounded-full shadow-md">
        <h1 className="text-2xl font-bold text-amber-900">Trendy</h1>
        <Basket />
    </nav>
  )
}
