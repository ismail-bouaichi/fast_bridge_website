import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fast Bridge Digital",
  robots: { index: false },
  alternates: { canonical: "/en/" },
};

// "/" sends visitors to their language: French or Arabic browsers get /fr/ or /ar/, everyone else /en/.
const pick = `(function(){var l=(navigator.language||'en').slice(0,2);location.replace('/'+(l==='fr'||l==='ar'?l:'en')+'/')})()`;

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <script dangerouslySetInnerHTML={{ __html: pick }} />
      <p style={{ fontFamily: "system-ui", padding: 24 }}>
        <a href="/en/">Fast Bridge Digital</a>
      </p>
    </>
  );
}
