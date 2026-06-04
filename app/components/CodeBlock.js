export default function CodeBlock({ lang, desc, children }) {
  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-lang">{lang}</span>
        {desc && <span className="code-desc">{desc}</span>}
      </div>
      <pre dangerouslySetInnerHTML={{ __html: children }} />
    </div>
  );
}
