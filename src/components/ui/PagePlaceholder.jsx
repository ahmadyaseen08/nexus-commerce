export default function PagePlaceholder({ title, phase, children }) {
  return (
    <section className="placeholder">
      <h1>{title}</h1>
      <p className="placeholder__phase">This page is built in {phase}.</p>
      {children}
    </section>
  );
}
