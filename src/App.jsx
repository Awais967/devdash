import { useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Auth from "./components/Auth";
import Footer from "./components/Footer";
import HtmlGuide from "./components/HtmlGuide";
import CssGuide from "./components/CssGuide";
import JsGuide from "./components/JsGuide";
import ReactGuide from "./components/ReactGuide";
import NodeGuide from "./components/NodeGuide";
import ExpressGuide from "./components/ExpressGuide";
import MongoGuide from "./components/MongoGuide";
import {
  MysqlGuide,
  TypescriptGuide,
  TailwindGuide,
  GitGuide,
  GithubGuide,
  NextGuide,
  FirebaseGuide,
  PostmanGuide,
} from "./components/TopicGuides";
import Dashboard from "./components/Dashboard";
import ContactForm from "./components/ContactForm";
import ProjectPage from "./components/ProjectPage";
import CertificatePage, { CertificateBadge } from "./components/Certificate";
import projectsData from "./Data/projectsData";

// naya guide page banao to yahan ek line add karo
const guides = {
  html: HtmlGuide,
  css: CssGuide,
  javascript: JsGuide,
  react: ReactGuide,
  node: NodeGuide,
  express: ExpressGuide,
  mongodb: MongoGuide,
  mysql: MysqlGuide,
  typescript: TypescriptGuide,
  tailwind: TailwindGuide,
  git: GitGuide,
  github: GithubGuide,
  nextjs: NextGuide,
  firebase: FirebaseGuide,
  postman: PostmanGuide,
};

// Contact page: login/signup ke neeche message form
function ContactPage() {
  return (
    <>
      <div className="bg-dark">
        <Auth />
      </div>
      <div className="bg-gray">
        <ContactForm />
      </div>
    </>
  );
}

// Navbar ke har link ka apna alag page
const pages = {
  about: About,
  roadmap: Services,
  learn: Skills,
  projects: Projects,
  reviews: Testimonials,
  contact: ContactPage,
  dashboard: Dashboard,
  certificate: CertificatePage,
};

// Purane links (jaise #skills) naye pages par bhej do
const legacy = {
  home: "home",
  about: "about",
  services: "roadmap",
  skills: "learn",
  projects: "projects",
  testimonials: "reviews",
  contact: "contact",
  message: "contact",
};

const getRoute = () => {
  const h = window.location.hash;

  const g = h.match(/^#\/learn\/(\w+)/);
  if (g && guides[g[1]]) return "guide:" + g[1];

  const pr = h.match(/^#\/projects\/([\w-]+)/);
  if (pr && projectsData.some((p) => p.slug === pr[1]))
    return "project:" + pr[1];

  const p = h.match(/^#\/(\w+)/);
  if (p && pages[p[1]]) return p[1];

  const l = h.match(/^#(\w+)$/);
  if (l && legacy[l[1]]) return legacy[l[1]];

  return "home";
};

function App() {
  const [route, setRoute] = useState(getRoute);
  const { user } = useAuth();

  useEffect(() => {
    const onHash = () => {
      // purana link ho to naye address par badal do
      const m = window.location.hash.match(/^#(\w+)$/);
      if (m && legacy[m[1]]) {
        const r = legacy[m[1]];
        window.location.replace(r === "home" ? "#/" : "#/" + r);
      }
      setRoute(getRoute());
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Login ke baad: jis guide par click kiya tha wahan bhej do
  useEffect(() => {
    if (!user) return;
    let next = null;
    try {
      next = sessionStorage.getItem("devdash-next");
    } catch {}
    if (next) {
      try {
        sessionStorage.removeItem("devdash-next");
      } catch {}
      window.location.hash = next;
    }
  }, [user]);

  // har naye page par upar se shuru
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  const isGuide = route.startsWith("guide:");
  const isProject = route.startsWith("project:");
  const Page = isGuide ? guides[route.slice(6)] : pages[route];
  const needsSpace = Page && !isGuide && !isProject && route !== "dashboard";

  return (
    <>
      <Navbar />

      {isProject ? (
        <div className="bg-dark">
          <ProjectPage key={route} slug={route.slice(8)} />
        </div>
      ) : route === "home" || !Page ? (
        // Home: sab kuch pehle ki tarah upar neeche
        <>
          <div className="bg-dark">
            <Hero />
          </div>
          <div className="bg-gray">
            <About />
          </div>
          <div className="bg-dark">
            <Services />
          </div>
          <div className="bg-gray">
            <Skills />
          </div>
          <div className="bg-dark">
            <Projects />
          </div>
          <div className="bg-gray">
            <Testimonials />
          </div>
          <div className="bg-dark">
            <Auth />
          </div>
          <div className="bg-gray">
            <ContactForm />
          </div>
        </>
      ) : (
        // Baqi: har link par naya alag page
        <div
          className="bg-dark"
          style={needsSpace ? { paddingTop: 70, minHeight: "70vh" } : undefined}
        >
          <Page key={route} />
        </div>
      )}

      <Footer />

      {route !== "certificate" && <CertificateBadge />}
    </>
  );
}

export default App;
