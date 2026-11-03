import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Is that photographer's portfolio theirs?</h1>
      <p>Fake vendors copy portfolios. Check before you pay a deposit.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Ask for references and a contract.</small></p>
    </main>
  );
}
