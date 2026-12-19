import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <main className="px-4 py-6">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
