import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import CertificateApp from "../app/certificate-app";
import Landing from "./landing";
import "../app/globals.css";

// Only the site served from the domain root (Vercel) starts with the landing page.
const HAS_LANDING = import.meta.env.BASE_URL === "/";

// QR codes and shared certificate links must open the product directly.
const wantsProduct = () =>
  !HAS_LANDING ||
  ["#app", "#verify"].includes(window.location.hash) ||
  new URLSearchParams(window.location.search).has("certificate");

function Root() {
  const [product, setProduct] = useState(wantsProduct);
  useEffect(() => {
    const sync = () => setProduct(wantsProduct());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const enter = () => {
    window.location.hash = "app";
    window.scrollTo(0, 0);
  };
  return product ? <CertificateApp /> : <Landing onEnter={enter} />;
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><Root /></React.StrictMode>);
