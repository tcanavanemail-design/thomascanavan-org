import { Outlet } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { NewsletterForm } from "./NewsletterForm";

export function Layout() {
  usePageMeta();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <NewsletterForm />
      <Footer />
    </>
  );
}
