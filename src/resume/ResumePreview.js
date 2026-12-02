import React from "react";
import { contactLinks, resume, theme } from "./resumeContent";

/**
 * On-screen preview of the resume. It uses the same content and the same point-based
 * type scale as the PDF (CSS `pt` units), so what you see is what the PDF contains.
 */
const { color, size } = theme;
const pt = (n) => `${n}pt`;

const Heading = ({ children }) => (
  <div style={{ marginTop: pt(13), marginBottom: pt(6), paddingBottom: pt(3), borderBottom: `0.7pt solid ${color.rule}` }}>
    <h2 style={{ margin: 0, fontFamily: "'Hanken Grotesk', sans-serif", fontWeight: 700, fontSize: pt(size.heading), color: color.ink, letterSpacing: "0.5pt" }}>
      {children}
    </h2>
  </div>
);

const Row = ({ left, right, link }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: pt(10) }}>
    <span style={{ fontWeight: 700, fontSize: pt(size.entry), color: color.ink }}>{left}</span>
    {link ? (
      <a href={link.href} target="_blank" rel="noopener noreferrer" style={{ fontSize: pt(size.small), color: color.accent, textDecoration: "none" }}>
        {link.text}
      </a>
    ) : (
      <span style={{ fontSize: pt(size.small), color: color.muted, whiteSpace: "nowrap" }}>{right}</span>
    )}
  </div>
);

const Org = ({ children }) => (
  <div style={{ fontWeight: 600, fontSize: pt(size.body), color: color.accent }}>{children}</div>
);

export default function ResumePreview() {
  return (
    <div
      style={{
        width: pt(theme.page.width),
        minHeight: pt(theme.page.height),
        boxSizing: "border-box",
        padding: `${pt(theme.margin.top)} ${pt(theme.margin.x)} ${pt(theme.margin.bottom)}`,
        background: "#fff",
        color: color.body,
        fontFamily: "'Hanken Grotesk', sans-serif",
        fontSize: pt(size.body),
        lineHeight: 1.25,
        position: "relative",
        boxShadow: "0 20px 50px -20px rgba(7,11,22,.45)",
      }}
    >
      <h1 style={{ margin: 0, fontFamily: "'Hanken Grotesk', sans-serif", fontWeight: 700, fontSize: pt(size.name), color: color.ink, lineHeight: 1.05 }}>
        {resume.name}
      </h1>
      <div style={{ marginTop: pt(4), fontFamily: "'Hanken Grotesk', sans-serif", fontWeight: 600, fontSize: pt(size.title), color: color.body }}>
        {resume.title}
      </div>
      <div style={{ marginTop: pt(9), display: "flex", flexWrap: "wrap", fontSize: pt(size.contact) }}>
        {contactLinks.map((c, i) => (
          <span key={c.text} style={{ display: "inline-flex" }}>
            {i > 0 && <span style={{ color: color.rule, margin: `0 ${pt(6)}` }}>|</span>}
            {c.href ? (
              <a href={c.href} style={{ color: color.body, textDecoration: "none" }}>{c.text}</a>
            ) : (
              <span>{c.text}</span>
            )}
          </span>
        ))}
      </div>

      <Heading>Summary</Heading>
      <p style={{ margin: 0, fontSize: pt(size.body + 0.4), lineHeight: theme.leading }}>{resume.summary}</p>

      <Heading>Technical Skills</Heading>
      {resume.skills.map((k) => (
        <div key={k.label} style={{ display: "flex", marginBottom: pt(2.5) }}>
          <span style={{ width: pt(118), flex: "none", fontWeight: 700, color: color.ink }}>{k.label}</span>
          <span>{k.value}</span>
        </div>
      ))}

      <Heading>Core Competencies</Heading>
      {resume.competencies.map((item) => (
        <div key={item.label} style={{ display: "flex", marginBottom: pt(3) }}>
          <span style={{ width: pt(74), flex: "none", fontWeight: 700, color: color.ink }}>{item.label}</span>
          <span>{item.value}</span>
        </div>
      ))}

      <Heading>Projects</Heading>
      {resume.projects.map((p) => (
        <div key={p.title} style={{ marginBottom: pt(9.5) }}>
          <Row left={p.title} link={p.link} />
          <div style={{ marginTop: pt(2) }}>{p.description}</div>
          <div style={{ marginTop: pt(2), fontSize: pt(size.small + 0.2), color: color.muted }}>
            <b style={{ fontWeight: 600, color: color.body }}>Stack: </b>
            {p.stack}
          </div>
        </div>
      ))}

      <Heading>Experience</Heading>
      {resume.experience.map((e) => (
        <div key={e.heading + e.org} style={{ marginBottom: pt(9.5) }}>
          <Row left={e.heading} right={e.period} />
          <Org>{e.org}</Org>
          {e.bullets.map((b) => (
            <div key={b} style={{ display: "flex", marginTop: pt(1.5) }}>
              <span style={{ width: pt(10), flex: "none", color: color.accent, fontWeight: 700 }}>•</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      ))}

      <Heading>Education</Heading>
      {resume.education.map((e) => (
        <div key={e.heading} style={{ marginBottom: pt(9.5) }}>
          <Row left={e.heading} right={e.period} />
          <Org>{e.org}</Org>
          <div style={{ marginTop: pt(2) }}>{e.note}</div>
        </div>
      ))}

      <Heading>Certifications</Heading>
      {resume.certifications.map((e) => (
        <div key={e.heading} style={{ marginBottom: pt(9.5) }}>
          <Row left={e.heading} right={e.period} />
          <Org>{e.org}</Org>
          <div style={{ marginTop: pt(2) }}>{e.note}</div>
        </div>
      ))}
    </div>
  );
}
