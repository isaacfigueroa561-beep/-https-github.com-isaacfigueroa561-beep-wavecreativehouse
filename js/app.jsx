/* global window, React, ReactDOM, Nav, Footer, ContactModal, Home, CaseStudy */
const { useState, useEffect } = React;

function parseRoute(hash) {
  // routes:
  //   ""     / "#/"          → home
  //   "#/work/<id>"          → case study
  const h = (hash || "").replace(/^#/, "");
  if (h === "" || h === "/" || h === "/home") return { name: "home" };
  const m = h.match(/^\/work\/([\w-]+)$/);
  if (m) return { name: "case-study", id: m[1] };
  return { name: "home" };
}

function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // close contact on route change
  useEffect(() => { setContactOpen(false); }, [route]);

  const openContact = () => setContactOpen(true);
  const closeContact = () => setContactOpen(false);

  return (
    <>
      <Nav onContactOpen={openContact}/>
      {route.name === "home" && <Home onContactOpen={openContact}/>}
      {route.name === "case-study" && <CaseStudy id={route.id} onContactOpen={openContact}/>}
      <Footer onContactOpen={openContact}/>
      <ContactModal open={contactOpen} onClose={closeContact}/>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<App/>);
