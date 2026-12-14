import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import CertificateApp from "../app/certificate-app";
import { resolveRoute, type SitePage } from "../lib/site-routes";
import Landing from "./landing";
import SegmentPage from "./segment-pages";
import SiteShell from "./site-shell";
import { AboutPage, ContactsPage, GalleryPage, NewsPage, ProjectPage } from "./site-pages";
import "../app/globals.css";

// Only the site served from the domain root (Vercel) starts with the landing page.
const HAS_LANDING = import.meta.env.BASE_URL === "/";

// QR codes and shared certificate links must open the product directly.
const currentRoute = () => resolveRoute(window.location.hash, window.location.search, HAS_LANDING);

function Page({ page }: { page: SitePage }) {
  switch (page) {
    case "about": return <AboutPage />;
    case "project": return <ProjectPage />;
    case "gallery": return <GalleryPage />;
    case "news": return <NewsPage />;
    case "contacts": return <ContactsPage />;
    default: return <SegmentPage segment={page} />;
  }
}

function Root() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const sync = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const enter = () => {
    window.location.hash = "app";
  };
  if (route.kind === "product") return <CertificateApp />;
  if (route.kind === "landing") return <Landing onEnter={enter} />;
  return <SiteShell onEnter={enter}><Page page={route.page} /></SiteShell>;
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><Root /></React.StrictMode>);
