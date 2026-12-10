// What roles commonly ask for, mapped to where each point is shown working,
// then the first ninety days - as a plan that starts by listening.

import { ASKED, SHOWS, DISCLAIMER, PLAN, QUESTIONS } from "../../portfolio.js";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";
import { Callout, Card, Grid, PageHeader, SectionTitle, Table } from "../../lib/ui.jsx";

export default function FirstDays() {
  const { t } = useTheme();
  return (
    <>
      <PageHeader
        title="First 90 days"
        shows={SHOWS.firstDays}
        subtitle="What data and AI engineering roles commonly ask for, mapped to where each point is shown working here. Then a plan for the first ninety days, which starts by learning how the team builds and sitting with the people who will rely on the work - because the right first piece of work is the one they need, and a demo cannot know that."
      />
      <Callout tone="neutral" title="What this is and is not">
        {DISCLAIMER} Construction is a business I know from building its data systems; nothing here claims to know how any particular
        employer works. That is the first thing to learn in a new role.
      </Callout>
      <SectionTitle>What roles ask for, and where it is shown</SectionTitle>
      <Card pad={0} rule={false}>
        <Table maxHeight={1000} rows={ASKED} columns={[
          { key: 0, label: "Commonly asked for", wrap: true, render: (r) => <span style={{ color: t.textMuted, fontWeight: 600 }}>{r[0]}</span> },
          { key: 1, label: "Here", wrap: true, render: (r) => r[1] },
          { key: 2, label: "Open", render: (r) => (
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {r[2].map(([label, to]) => <Link key={to} to={to} style={{ color: t.accent, fontWeight: 650, fontSize: 12.5 }}>{label}</Link>)}
            </div>
          ) },
        ]} />
      </Card>
      <SectionTitle>The first ninety days</SectionTitle>
      <Grid cols={3} min={280}>
        {PLAN.map((p) => (
          <Card key={p.when} title={p.when}>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>{p.items.map((i) => <li key={i} style={{ marginBottom: 6 }}>{i}</li>)}</ul>
          </Card>
        ))}
      </Grid>
      <SectionTitle>Questions I would ask first</SectionTitle>
      <Card>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.7 }}>
          {QUESTIONS.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </Card>
    </>
  );
}
