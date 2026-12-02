import React from "react";
import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { contactLinks, resume, theme } from "./resumeContent";

/**
 * The downloadable resume. Real selectable text (ATS-friendly), single column,
 * standard section headings, and explicit page-break rules so nothing is ever cut off.
 */

// Fonts are served from /public/fonts so the PDF never depends on a third-party request.
const base = (process.env.PUBLIC_URL || "") + "/fonts";
Font.register({
  family: "Hanken",
  fonts: [
    { src: `${base}/Hanken-400.woff`, fontWeight: 400 },
    { src: `${base}/Hanken-500.woff`, fontWeight: 500 },
    { src: `${base}/Hanken-600.woff`, fontWeight: 600 },
    { src: `${base}/Hanken-700.woff`, fontWeight: 700 },
  ],
});
// Never break words with hyphens; keeps URLs and tech names intact
Font.registerHyphenationCallback((word) => [word]);

const { color, size, margin } = theme;

// NOTE: do not set lineHeight on <Page>: react-pdf drops the page-number render text when it is set there.
// It is also left off single-line styles because react-pdf adds uneven space under them.
const s = StyleSheet.create({
  page: {
    paddingTop: margin.top,
    paddingBottom: margin.bottom,
    paddingHorizontal: margin.x,
    fontFamily: "Hanken",
    fontSize: size.body,
    color: color.body,
    backgroundColor: "#FFFFFF",
  },
  name: { fontWeight: 700, fontSize: size.name, color: color.ink, lineHeight: 1.05 },
  title: { fontWeight: 600, fontSize: size.title, color: color.body, marginTop: 4 },
  contactRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 9 },
  contactItem: { fontSize: size.contact, color: color.body, textDecoration: "none" },
  contactSep: { fontSize: size.contact, color: color.rule, marginHorizontal: 6 },

  section: { marginTop: 13 },
  headingWrap: { borderBottomWidth: 0.7, borderBottomColor: color.rule, paddingBottom: 3, marginBottom: 6 },
  heading: { fontWeight: 700, fontSize: size.heading, color: color.ink, letterSpacing: 0.5 },

  summary: { lineHeight: theme.leading, fontSize: size.body + 0.4, color: color.body },

  skillRow: { flexDirection: "row", marginBottom: 2.5 },
  skillLabel: { width: 118, fontWeight: 700, color: color.ink },
  skillValue: { flex: 1 },
  competencyRow: { flexDirection: "row", marginBottom: 3 },
  competencyLabel: { width: 74, fontWeight: 700, color: color.ink },
  competencyValue: { flex: 1 },

  entry: { marginBottom: 7 },
  entryTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  entryTitle: { fontWeight: 700, fontSize: size.entry, color: color.ink, flexShrink: 1 },
  entryMeta: { fontSize: size.small, color: color.muted, marginLeft: 10 },
  entryLink: { fontSize: size.small, color: color.accent, textDecoration: "none", marginLeft: 10 },
  entryOrg: { fontWeight: 600, color: color.body, fontSize: size.body, marginTop: 0.5 },
  entryText: { marginTop: 2 },
  stackLine: { marginTop: 2, fontSize: size.small + 0.2, color: color.muted },
  stackLabel: { fontWeight: 600, color: color.body },

  bulletRow: { flexDirection: "row", marginTop: 1.5 },
  bullet: { width: 10, color: color.body, fontWeight: 700 },
  bulletText: { flex: 1 },

  footerLeft: { position: "absolute", bottom: 22, left: margin.x, fontSize: size.small - 0.5, color: color.muted },
  footerRight: { position: "absolute", bottom: 22, right: margin.x, width: 120, textAlign: "right", fontSize: size.small - 0.5, color: color.muted },
});

const Section = ({ title, children, keepTogether = false }) => (
  <View style={s.section} wrap={!keepTogether}>
    {/* minPresenceAhead stops a heading being stranded at the bottom of a page */}
    <View style={s.headingWrap} minPresenceAhead={70}>
      <Text style={s.heading}>{title}</Text>
    </View>
    {children}
  </View>
);

const Bullets = ({ items }) =>
  items.map((b) => (
    <View key={b} style={s.bulletRow}>
      <Text style={s.bullet}>•</Text>
      <Text style={s.bulletText}>{b}</Text>
    </View>
  ));

export default function ResumeDocument() {
  return (
    <Document
      title={`${resume.name} - Resume`}
      author={resume.name}
      subject={resume.title}
      keywords="software developer, AI engineer, machine learning, full-stack, React, Python"
    >
      <Page size="A4" style={s.page}>
        <View>
        {/* Header */}
        <View>
          <Text style={s.name}>{resume.name}</Text>
          <Text style={s.title}>{resume.title}</Text>
          <View style={s.contactRow}>
            {contactLinks.map((c, i) => (
              <View key={c.text} style={{ flexDirection: "row" }}>
                {i > 0 && <Text style={s.contactSep}>|</Text>}
                {c.href ? (
                  <Link src={c.href} style={s.contactItem}>
                    {c.text}
                  </Link>
                ) : (
                  <Text style={s.contactItem}>{c.text}</Text>
                )}
              </View>
            ))}
          </View>
        </View>

        <Section title="Summary">
          <Text style={s.summary}>{resume.summary}</Text>
        </Section>

        <Section title="Technical Skills">
          {resume.skills.map((k) => (
            <View key={k.label} style={s.skillRow} wrap={false}>
              <Text style={s.skillLabel}>{k.label}</Text>
              <Text style={s.skillValue}>{k.value}</Text>
            </View>
          ))}
        </Section>

        <Section title="Core Competencies">
          {resume.competencies.map((item) => (
            <View key={item.label} style={s.competencyRow} wrap={false}>
              <Text style={s.competencyLabel}>{item.label}</Text>
              <Text style={s.competencyValue}>{item.value}</Text>
            </View>
          ))}
        </Section>

        <Section title="Projects">
          {resume.projects.map((p) => (
            <View key={p.title} style={s.entry} wrap={false}>
              <View style={s.entryTop}>
                <Text style={s.entryTitle}>{p.title}</Text>
                {p.link && (
                  <Link src={p.link.href} style={s.entryLink}>
                    {p.link.text}
                  </Link>
                )}
              </View>
              <Text style={s.entryText}>{p.description}</Text>
              <Text style={s.stackLine}>
                <Text style={s.stackLabel}>Stack: </Text>
                {p.stack}
              </Text>
            </View>
          ))}
        </Section>

        <Section title="Experience">
          {resume.experience.map((e) => (
            <View key={e.heading + e.org} style={s.entry} wrap={false}>
              <View style={s.entryTop}>
                <Text style={s.entryTitle}>{e.heading}</Text>
                <Text style={s.entryMeta}>{e.period}</Text>
              </View>
              <Text style={s.entryOrg}>{e.org}</Text>
              <Bullets items={e.bullets} />
            </View>
          ))}
        </Section>

        <Section title="Education">
          {resume.education.map((e) => (
            <View key={e.heading} style={s.entry} wrap={false}>
              <View style={s.entryTop}>
                <Text style={s.entryTitle}>{e.heading}</Text>
                <Text style={s.entryMeta}>{e.period}</Text>
              </View>
              <Text style={s.entryOrg}>{e.org}</Text>
              <Text style={s.entryText}>{e.note}</Text>
            </View>
          ))}
        </Section>

        <Section title="Certifications">
          {resume.certifications.map((e) => (
            <View key={e.heading} style={s.entry} wrap={false}>
              <View style={s.entryTop}>
                <Text style={s.entryTitle}>{e.heading}</Text>
                <Text style={s.entryMeta}>{e.period}</Text>
              </View>
              <Text style={s.entryOrg}>{e.org}</Text>
              <Text style={s.entryText}>{e.note}</Text>
            </View>
          ))}
        </Section>

        </View>

        {/* Page footer (repeats on every page) */}
        <Text style={s.footerLeft} fixed>
          {resume.name}
        </Text>
        <Text
          style={s.footerRight}
          fixed
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
        />
      </Page>
    </Document>
  );
}
