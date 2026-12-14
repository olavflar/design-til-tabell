import { useId, useState } from "react";
import {
  Button,
  Card,
  Chip,
  Details,
  Fieldset,
  Heading,
  Link,
  List,
  Paragraph,
  Table,
  Tabs,
  Tag,
} from "@digdir/designsystemet-react";
import {
  CalendarIcon,
  CloudIcon,
  PersonIcon,
  RaindropIcon,
  SnowIcon,
  SunIcon,
} from "@navikt/aksel-icons";
import { CASES, StatusTag, byNewest } from "../components/cases.jsx";
import { rows as elbilRows } from "../tabell/Tabell.jsx";

/* Eksempler som manglet i artikkelutkastet (Kimbo versjon C). Alle data er fiktive. */

const int = new Intl.NumberFormat("nb-NO");
const pct = new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 0 });
const sorted = [...CASES].sort(byNewest);

/* -------------------------------------------------------------------------- */
/* Design og opplevelse: nøkkeltall og kort tekst før dataene                  */
/* -------------------------------------------------------------------------- */

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

/**
 * Det viktigste først: en kort tekst og tre nøkkeltall. Alle tallene ligger i en
 * tabell under. På liten skjerm er tabellen lukket i en Details, så brukeren
 * ser svaret uten å måtte lese tabellen. På stor skjerm står tabellen åpen.
 */
export function KeyFigures({ large = false }) {
  const id = useId();
  const total = (j) => elbilRows.reduce((sum, r) => sum + r.verdier[j], 0);
  const last = total(YEARS.length - 1);
  const prev = total(YEARS.length - 2);
  const first = total(0);
  const top = [...elbilRows].sort((a, b) => b.verdier.at(-1) - a.verdier.at(-1))[0];
  const growth = ((last - prev) / prev) * 100;
  const since = ((last - first) / first) * 100;

  const table = (
    <div className="scroll-area" role="region" aria-labelledby={`${id}-cap`} tabIndex={0}>
      <Table data-size="sm" zebra className="sticky-first">
        <caption id={`${id}-cap`}>Nye elbiler per fylke, 2019–2024</caption>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell scope="col">Fylke</Table.HeaderCell>
            {YEARS.map((y) => <Table.HeaderCell key={y} scope="col" className="num">{y}</Table.HeaderCell>)}
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {elbilRows.map((r) => (
            <Table.Row key={r.navn}>
              <Table.HeaderCell scope="row">{r.navn}</Table.HeaderCell>
              {r.verdier.map((v, j) => <Table.Cell key={j} className="num">{int.format(v)}</Table.Cell>)}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  );

  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Nye elbiler i 2024</Heading>
      <Paragraph data-size="sm" className="meta"><Tag data-size="sm" data-color="warning">Fiktive tall</Tag></Paragraph>
      <Paragraph data-size="sm">
        Det ble registrert {int.format(last)} nye elbiler i 2024. Det er {pct.format(growth)} prosent flere enn året før
        og {pct.format(since)} prosent flere enn i 2019. Flest kom i {top.navn}.
      </Paragraph>
      {/* Nøkkeltallene er en liste: hvert tall med teksten som sier hva det er */}
      <List.Unordered className="figures" role="list" aria-label="Nøkkeltall">
        <List.Item>
          <span className="figures__value">{int.format(last)}</span>
          <span className="figures__label">nye elbiler i 2024</span>
        </List.Item>
        <List.Item>
          <span className="figures__value">+{pct.format(growth)} %</span>
          <span className="figures__label">fra 2023</span>
        </List.Item>
        <List.Item>
          <span className="figures__value">+{pct.format(since)} %</span>
          <span className="figures__label">fra 2019</span>
        </List.Item>
      </List.Unordered>
      {large ? table : (
        <Details data-size="sm">
          <Details.Summary>Se alle tallene per fylke</Details.Summary>
          <Details.Content>{table}</Details.Content>
        </Details>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hva trenger brukeren å se samtidig: hurtigvalg for hvilke opplysninger      */
/* -------------------------------------------------------------------------- */

const FIELDS = [
  { key: "status", label: "Status", render: (c) => <StatusTag status={c.status} /> },
  { key: "caseNumber", label: "Saksnummer" },
  { key: "received", label: "Mottatt" },
  { key: "updated", label: "Sist oppdatert" },
  { key: "handler", label: "Behandler" },
];
const NUMERIC = new Set(["caseNumber", "received", "updated"]);

/**
 * Brukeren velger selv hvilke opplysninger som vises, med Chip i en Fieldset.
 * Navnet på saken står alltid. Endringen meldes til skjermlesere.
 * Stor skjerm: kolonnene i tabellen. Liten skjerm: linjene i hver oppføring.
 */
export function FieldPicker({ large = false }) {
  const id = useId();
  const [shown, setShown] = useState(["status", "updated"]);
  const fields = FIELDS.filter((f) => shown.includes(f.key));
  const toggle = (key) => setShown((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));
  const value = (f, c) => (f.render ? f.render(c) : c[f.key]);

  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Mine saker</Heading>
      <Fieldset data-size="sm">
        <Fieldset.Legend>Vis i listen</Fieldset.Legend>
        <div className="chips">
          {FIELDS.map((f) => (
            <Chip.Checkbox key={f.key} data-size="sm" checked={shown.includes(f.key)} onChange={() => toggle(f.key)}>
              {f.label}
            </Chip.Checkbox>
          ))}
        </div>
      </Fieldset>
      <Paragraph role="status" data-size="sm" className="meta">
        Viser {fields.length} av {FIELDS.length} opplysninger i tillegg til navnet på saken
      </Paragraph>
      {large ? (
        <div className="table-scroll" role="region" aria-labelledby={id} tabIndex={0}>
          <Table data-size="sm" zebra className="case-table">
            <caption className="ds-sr-only">Mine saker</caption>
            <Table.Head>
              <Table.Row>
                <Table.HeaderCell scope="col">Sak</Table.HeaderCell>
                {fields.map((f) => <Table.HeaderCell key={f.key} scope="col">{f.label}</Table.HeaderCell>)}
              </Table.Row>
            </Table.Head>
            <Table.Body>
              {sorted.map((c) => (
                <Table.Row key={c.id}>
                  <Table.HeaderCell scope="row"><Link href={`#${c.id}`}>{c.title}</Link></Table.HeaderCell>
                  {fields.map((f) => (
                    <Table.Cell key={f.key} className={NUMERIC.has(f.key) ? "num" : undefined}>{value(f, c)}</Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </div>
      ) : (
        <List.Unordered className="stacked" role="list" aria-labelledby={id}>
          {sorted.map((c) => (
            <List.Item key={c.id}>
              <Heading level={4} data-size="2xs"><Link href={`#${c.id}`}>{c.title}</Link></Heading>
              {fields.length > 0 && (
                <dl className="kv kv--inline">
                  {fields.map((f) => (
                    <div key={f.key}>
                      {/* Merkelappen sier selv hva statusen er, så den trenger ingen ledetekst */}
                      <dt className={f.key === "status" ? "ds-sr-only" : undefined}>{f.label}</dt>
                      <dd>{value(f, c)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </List.Item>
          ))}
        </List.Unordered>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Piktogrammer og symboler, og to visninger av de samme dataene               */
/* -------------------------------------------------------------------------- */

const WEATHER = {
  sol: { Icon: SunIcon, text: "Sol" },
  skyet: { Icon: CloudIcon, text: "Skyet" },
  regn: { Icon: RaindropIcon, text: "Regn" },
  sno: { Icon: SnowIcon, text: "Snø" },
};
const DAYS = [
  { day: "I dag", date: "fre. 11.12.", sym: "regn", max: 7, min: 4, rain: 12.4, wind: 9 },
  { day: "Lørdag", date: "12.12.", sym: "regn", max: 6, min: 3, rain: 8.1, wind: 11 },
  { day: "Søndag", date: "13.12.", sym: "skyet", max: 5, min: 2, rain: 0.6, wind: 6 },
  { day: "Mandag", date: "14.12.", sym: "sol", max: 3, min: -1, rain: 0, wind: 3 },
  { day: "Tirsdag", date: "15.12.", sym: "sno", max: 1, min: -2, rain: 4.2, wind: 5 },
  { day: "Onsdag", date: "16.12.", sym: "skyet", max: 2, min: -1, rain: 0.2, wind: 4 },
  { day: "Torsdag", date: "17.12.", sym: "regn", max: 6, min: 2, rain: 15.0, wind: 13 },
];
const deg = (n) => `${n}°`;
const mm = new Intl.NumberFormat("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Værsymbolet er et bilde med tekst, så skjermlesere får «Regn» og ikke ingenting */
function Symbol({ sym }) {
  const { Icon, text } = WEATHER[sym];
  return <Icon title={text} fontSize="1.75rem" className="wx-icon" />;
}

/**
 * Værvarsel: symbolene erstatter en tekstkolonne og kan tolkes i ett blikk.
 * Vi vet ikke om brukeren vil ha et raskt overblikk eller alle tallene, så det
 * er to visninger. Stor skjerm: alt i én tabell. Liten skjerm: faner.
 */
export function Weather({ large = false }) {
  const id = useId();
  const [view, setView] = useState("kort");

  const all = (
    <div className="scroll-area" role="region" aria-labelledby={`${id}-cap`} tabIndex={0}>
      <Table data-size="sm" zebra className="sticky-first">
        <caption id={`${id}-cap`} className="ds-sr-only">Værvarsel for Bergen, sju dager</caption>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell scope="col">Dag</Table.HeaderCell>
            <Table.HeaderCell scope="col">Vær</Table.HeaderCell>
            <Table.HeaderCell scope="col" className="num">Maks</Table.HeaderCell>
            <Table.HeaderCell scope="col" className="num">Min</Table.HeaderCell>
            <Table.HeaderCell scope="col" className="num">Nedbør (mm)</Table.HeaderCell>
            <Table.HeaderCell scope="col" className="num">Vind (m/s)</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {DAYS.map((d) => (
            <Table.Row key={d.date}>
              <Table.HeaderCell scope="row">{d.day} <span className="subtle">{d.date}</span></Table.HeaderCell>
              <Table.Cell><Symbol sym={d.sym} /></Table.Cell>
              <Table.Cell className="num">{deg(d.max)}</Table.Cell>
              <Table.Cell className="num">{deg(d.min)}</Table.Cell>
              <Table.Cell className="num">{mm.format(d.rain)}</Table.Cell>
              <Table.Cell className="num">{d.wind}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  );

  /* Kort fortalt: dag, symbol og temperatur. Én linje per dag, som en liste. */
  const brief = (
    <List.Unordered className="stacked" role="list" aria-label="Værvarsel kort fortalt">
      {DAYS.map((d) => (
        <List.Item key={d.date}>
          <div className="row wx-row">
            <Heading level={4} data-size="2xs" className="row__title">{d.day} <span className="subtle">{d.date}</span></Heading>
            <Symbol sym={d.sym} />
            <Paragraph data-size="sm" className="num wx-temp">
              <strong>{deg(d.max)}</strong> <span className="subtle">/ {deg(d.min)}</span>
            </Paragraph>
          </div>
        </List.Item>
      ))}
    </List.Unordered>
  );

  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Været i Bergen</Heading>
      <Paragraph data-size="sm" className="meta">
        Høyeste og laveste temperatur. <Tag data-size="sm" data-color="warning">Fiktivt varsel</Tag>
      </Paragraph>
      {large ? all : (
        <Tabs data-size="sm" value={view} onChange={setView}>
          <Tabs.List aria-label="Velg visning">
            <Tabs.Tab value="kort">Kort fortalt</Tabs.Tab>
            <Tabs.Tab value="alle">Alle tall</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="kort">{brief}</Tabs.Panel>
          <Tabs.Panel value="alle">{all}</Tabs.Panel>
        </Tabs>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Små repetisjoner (small multiples)                                         */
/* -------------------------------------------------------------------------- */

/* Strømpris per time i dag, øre per kWh. Samme døgnform, ulikt nivå per område. */
const SHAPE = [0.62, 0.58, 0.55, 0.54, 0.56, 0.66, 0.88, 1.18, 1.32, 1.2, 1.05, 0.98, 0.94, 0.92, 0.95, 1.04, 1.22, 1.45, 1.52, 1.38, 1.16, 0.98, 0.84, 0.72];
const AREAS = [
  { code: "NO1", name: "Østlandet", level: 96, wiggle: 3 },
  { code: "NO2", name: "Sørlandet", level: 104, wiggle: 5 },
  { code: "NO3", name: "Midt-Norge", level: 38, wiggle: 2 },
  { code: "NO4", name: "Nord-Norge", level: 21, wiggle: 1 },
  { code: "NO5", name: "Vestlandet", level: 88, wiggle: 4 },
].map((a) => ({ ...a, prices: SHAPE.map((s, h) => Math.round(a.level * s + ((h * a.wiggle) % 7) - 3)) }));
const SCALE_MAX = 170; // felles skala for alle områdene, så figurene kan sammenlignes
const hour = (h) => `kl. ${String(h).padStart(2, "0")}.00`;

function DayChart({ prices }) {
  const w = 144, h = 48, bw = w / prices.length;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" aria-hidden className="mini-chart">
      {prices.map((p, i) => {
        const bh = Math.max(1, (p / SCALE_MAX) * h);
        return <rect key={i} x={i * bw + 0.5} y={h - bh} width={bw - 1} height={bh} />;
      })}
    </svg>
  );
}

/**
 * Små repetisjoner: én lik figur per prisområde, med samme skala og akser, så
 * øyet bare trenger å se på forskjellene. Figuren er bare visuell. Teksten under
 * sier det viktigste: snitt, billigste og dyreste time.
 * Liten skjerm: to figurer i bredden. Stor skjerm: alle fem på én rad.
 */
export function PowerPrices({ large = false }) {
  const id = useId();
  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Strømpris i dag</Heading>
      <Paragraph data-size="sm" className="meta">
        Øre per kWh, per time. Samme skala i alle figurene. <Tag data-size="sm" data-color="warning">Fiktive priser</Tag>
      </Paragraph>
      <List.Unordered className={`multiples multiples--${large ? "row" : "two"}`} role="list" aria-labelledby={id}>
        {AREAS.map((a) => {
          const avg = Math.round(a.prices.reduce((s, p) => s + p, 0) / a.prices.length);
          const lo = a.prices.indexOf(Math.min(...a.prices));
          const hi = a.prices.indexOf(Math.max(...a.prices));
          return (
            <List.Item key={a.code}>
              <Heading level={4} data-size="2xs">{a.name} <span className="subtle">{a.code}</span></Heading>
              <Paragraph data-size="sm"><strong className="multiples__value">{avg}</strong> øre i snitt</Paragraph>
              <DayChart prices={a.prices} />
              <Paragraph data-size="xs" className="subtle">
                Billigst {hour(lo)}, dyrest {hour(hi)}
              </Paragraph>
            </List.Item>
          );
        })}
      </List.Unordered>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Presenter nøkkelen                                                         */
/* -------------------------------------------------------------------------- */

const TWO = sorted.slice(0, 2);

/**
 * Samme to oppføringer med nøkkelen (ledeteksten) plassert på seks måter.
 * Kolonneoverskrifter er en tabell. De andre er lister der hver oppføring har
 * ledetekst og verdi i en dl, så skjermlesere får vite hva verdien er, også
 * når ledeteksten er et ikon eller bare finnes for skjermlesere.
 */
export function KeyPlacement({ large = false }) {
  const id = useId();
  const variants = [
    {
      key: "ingen",
      title: "Ingen nøkkel",
      text: "Når verdiene forklarer seg selv. Datoen er ikke merket, så brukeren må gjette hvilken dato det er.",
      body: (
        <List.Unordered className="stacked" role="list" aria-label="Ingen nøkkel">
          {TWO.map((c) => (
            <List.Item key={c.id}>
              <Paragraph data-size="sm"><strong>{c.title}</strong></Paragraph>
              <div className="row"><StatusTag status={c.status} /><Paragraph data-size="sm" className="num subtle">{c.received}</Paragraph></div>
            </List.Item>
          ))}
        </List.Unordered>
      ),
    },
    {
      key: "kolonne",
      title: "Som kolonneoverskrift",
      text: "Nøkkelen står én gang. Krever at alle verdiene får plass i bredden.",
      body: (
        /* Rulleflate i tilfelle kolonnene ikke får plass på de smaleste skjermene */
        <div className="table-scroll" role="region" aria-label="Som kolonneoverskrift, tabell" tabIndex={0}>
        <Table data-size="sm" className="kp-table">
          <caption className="ds-sr-only">Som kolonneoverskrift</caption>
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell scope="col">Sak</Table.HeaderCell>
              <Table.HeaderCell scope="col">Status</Table.HeaderCell>
              <Table.HeaderCell scope="col" className="num">Mottatt</Table.HeaderCell>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {TWO.map((c) => (
              <Table.Row key={c.id}>
                <Table.HeaderCell scope="row" className="plain">{c.title}</Table.HeaderCell>
                <Table.Cell><StatusTag status={c.status} /></Table.Cell>
                <Table.Cell className="num">{c.received}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
        </div>
      ),
    },
    { key: "side", title: "Til venstre for verdien", text: "Lett å lese nedover, men tar en linje per opplysning.", kv: "kv--side" },
    { key: "over", title: "Over verdien", text: "Gir plass til lange verdier, men tar mest plass i høyden.", kv: "kv--over" },
    { key: "foran", title: "Foran verdien", text: "Kompakt. Passer når det er få og korte opplysninger.", kv: "kv--inline" },
    { key: "ikon", title: "Ikon i stedet for tekst", text: "Sparer mest plass, men bare kjente ikoner kan tolkes uten tekst. Teksten finnes for skjermlesere.", kv: "kv--inline", icons: true },
  ];

  const kvList = (v) => (
    <List.Unordered className="stacked" role="list" aria-label={v.title}>
      {TWO.map((c) => (
        <List.Item key={c.id}>
          <Paragraph data-size="sm"><strong>{c.title}</strong></Paragraph>
          <dl className={`kv ${v.kv}`}>
            <div><dt className="ds-sr-only">Status</dt><dd><StatusTag status={c.status} /></dd></div>
            <div>
              <dt>{v.icons ? <><CalendarIcon aria-hidden fontSize="1.25rem" /><span className="ds-sr-only">Mottatt</span></> : "Mottatt"}</dt>
              <dd className="num">{c.received}</dd>
            </div>
            <div>
              <dt>{v.icons ? <><PersonIcon aria-hidden fontSize="1.25rem" /><span className="ds-sr-only">Behandler</span></> : "Behandler"}</dt>
              <dd>{c.handler}</dd>
            </div>
          </dl>
        </List.Item>
      ))}
    </List.Unordered>
  );

  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Nøkkelen vist på seks måter</Heading>
      <div className={large ? "kp-grid" : "kp-stack"}>
        {variants.map((v) => (
          <section key={v.key} className="kp" aria-labelledby={`${id}-${v.key}`}>
            <Heading level={4} data-size="xs" id={`${id}-${v.key}`}>{v.title}</Heading>
            <Paragraph data-size="sm" className="subtle">{v.text}</Paragraph>
            {v.body ?? kvList(v)}
          </section>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tomme felter                                                               */
/* -------------------------------------------------------------------------- */

const DOCTORS = [
  { id: "l1", name: "Kari Nordmann", office: "Sentrum legesenter", free: 12, language: "Norsk, engelsk", phone: "55 11 22 33" },
  { id: "l2", name: "Ola Hansen", office: "Fjellsiden legekontor", free: 3, language: null, phone: "55 44 55 66" },
  { id: "l3", name: "Amina Hassan", office: "Sentrum legesenter", free: 0, language: "Norsk, somali, arabisk", phone: null },
  { id: "l4", name: "Per Berg", office: "Laksevåg legesenter", free: 25, language: null, phone: null },
];
const DOC_FIELDS = [
  { key: "free", label: "Ledige plasser", num: true },
  { key: "language", label: "Språk" },
  { key: "phone", label: "Telefon", num: true },
];
const EMPTY = [
  { value: "strek", label: "Strek" },
  { value: "tekst", label: "«Ikke oppgitt»" },
  { value: "skjul", label: "Skjul" },
];

/** Tom verdi: streken er bare visuell, skjermlesere får «Ikke oppgitt» */
function Empty({ mode }) {
  if (mode === "tekst") return <span className="subtle">Ikke oppgitt</span>;
  if (mode === "strek") return <><span aria-hidden>–</span><span className="ds-sr-only">Ikke oppgitt</span></>;
  return null;
}

/**
 * Tre måter å vise tomme felter, så gruppen kan se forskjellen. Merk at null
 * ledige plasser er en verdi, ikke et tomt felt. I tabellen kan ikke en celle
 * skjules, så «Skjul» gir en tom celle der.
 */
export function EmptyFields({ large = false }) {
  const id = useId();
  const [mode, setMode] = useState("strek");
  const label = EMPTY.find((e) => e.value === mode).label;

  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Fastleger med ledige plasser</Heading>
      <Paragraph data-size="sm" className="meta"><Tag data-size="sm" data-color="warning">Fiktive leger</Tag></Paragraph>
      <Fieldset data-size="sm">
        <Fieldset.Legend>Vis tomme felter som</Fieldset.Legend>
        <div className="chips">
          {EMPTY.map((e) => (
            <Chip.Radio key={e.value} data-size="sm" name={`${id}-empty`} value={e.value} checked={mode === e.value} onChange={() => setMode(e.value)}>
              {e.label}
            </Chip.Radio>
          ))}
        </div>
      </Fieldset>
      <Paragraph role="status" className="ds-sr-only">Tomme felter vises som {label}</Paragraph>
      {large ? (
        <div className="table-scroll" role="region" aria-labelledby={id} tabIndex={0}>
        <Table data-size="sm" zebra className="case-table">
          <caption className="ds-sr-only">Fastleger med ledige plasser</caption>
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell scope="col">Lege</Table.HeaderCell>
              <Table.HeaderCell scope="col">Legekontor</Table.HeaderCell>
              {DOC_FIELDS.map((f) => <Table.HeaderCell key={f.key} scope="col" className={f.num ? "num" : undefined}>{f.label}</Table.HeaderCell>)}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {DOCTORS.map((d) => (
              <Table.Row key={d.id}>
                <Table.HeaderCell scope="row">{d.name}</Table.HeaderCell>
                <Table.Cell>{d.office}</Table.Cell>
                {DOC_FIELDS.map((f) => (
                  <Table.Cell key={f.key} className={f.num ? "num" : undefined}>{d[f.key] ?? <Empty mode={mode} />}</Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
        </div>
      ) : (
        <List.Unordered className="stacked" role="list" aria-labelledby={id}>
          {DOCTORS.map((d) => (
            <List.Item key={d.id}>
              <Heading level={4} data-size="2xs">{d.name}</Heading>
              <Paragraph data-size="sm" className="subtle">{d.office}</Paragraph>
              <dl className="kv kv--over">
                {DOC_FIELDS.filter((f) => mode !== "skjul" || d[f.key] != null).map((f) => (
                  <div key={f.key}>
                    <dt>{f.label}</dt>
                    <dd className={f.num ? "num" : undefined}>{d[f.key] ?? <Empty mode={mode} />}</dd>
                  </div>
                ))}
              </dl>
            </List.Item>
          ))}
        </List.Unordered>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hvis noe skal være klikkbart                                               */
/* -------------------------------------------------------------------------- */

const DOCS = [
  { id: "d1", title: "Leieavtale, Storgata 12", from: "Utleiemegleren", date: "10.12.2026" },
  { id: "d2", title: "Arbeidskontrakt", from: "Bergen kommune", date: "08.12.2026" },
  { id: "d3", title: "Fullmakt, dødsbo", from: "Tingretten", date: "02.12.2026" },
];
const CLICK = [
  {
    value: "hele",
    label: "Hele oppføringen",
    text: "Når oppføringen bare har én ting å gjøre: åpne den. Card med lenke i overskriften gjør hele kortet klikkbart.",
  },
  {
    value: "lenke",
    label: "Bare en lenke",
    text: "Når det skal være tydelig hva som er klikkbart, eller oppføringen har tekst brukeren vil markere og kopiere.",
  },
  {
    value: "knapp",
    label: "Bare en knapp",
    text: "Når handlingen er viktigere enn å åpne oppføringen. Knappen sier hva som skjer.",
  },
  {
    value: "begge",
    label: "Oppføringen og en knapp",
    text: "Kortet åpner dokumentet, og knappen gjør noe annet. Card sender ikke klikk på knappen videre til lenken.",
  },
];

/**
 * Fire måter å gjøre en oppføring klikkbar. Brukeren bytter mellom dem med
 * Chip, så de kan sammenlignes i samme ramme. Hver oppføring har aldri to
 * lenker til samme sted.
 */
export function Clickable({ large = false }) {
  const id = useId();
  const [mode, setMode] = useState("hele");
  const [message, setMessage] = useState("");
  const current = CLICK.find((c) => c.value === mode);
  const sign = (d) => setMessage(`Du har åpnet signering av «${d.title}».`);

  const item = (d) => {
    const meta = <Paragraph data-size="sm" className="subtle">{d.from} · <span className="num">{d.date}</span></Paragraph>;
    if (mode === "hele") {
      return (
        <Card data-size="sm">
          <Heading level={4} data-size="2xs"><Link href={`#${d.id}`}>{d.title}</Link></Heading>
          {meta}
        </Card>
      );
    }
    if (mode === "begge") {
      return (
        <Card data-size="sm">
          <Heading level={4} data-size="2xs"><Link href={`#${d.id}`}>{d.title}</Link></Heading>
          {meta}
          <Button data-size="sm" variant="secondary" onClick={() => sign(d)}>Signer</Button>
        </Card>
      );
    }
    return (
      <div className="click-plain">
        <Heading level={4} data-size="2xs">{mode === "lenke" ? <Link href={`#${d.id}`}>{d.title}</Link> : d.title}</Heading>
        {meta}
        {mode === "knapp" && <Button data-size="sm" variant="secondary" onClick={() => sign(d)}>Signer</Button>}
      </div>
    );
  };

  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Til signering</Heading>
      <Fieldset data-size="sm">
        <Fieldset.Legend>Hva er klikkbart?</Fieldset.Legend>
        <div className="chips">
          {CLICK.map((c) => (
            <Chip.Radio key={c.value} data-size="sm" name={`${id}-click`} value={c.value} checked={mode === c.value}
              onChange={() => { setMode(c.value); setMessage(""); }}>
              {c.label}
            </Chip.Radio>
          ))}
        </div>
      </Fieldset>
      <Paragraph data-size="sm">{current.text}</Paragraph>
      <List.Unordered className={mode === "hele" || mode === "begge" ? `card-list${large ? " card-list--grid" : ""}` : "stacked"} role="list" aria-labelledby={id}>
        {DOCS.map((d) => <List.Item key={d.id}>{item(d)}</List.Item>)}
      </List.Unordered>
      <Paragraph role="status" data-size="sm">{message}</Paragraph>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Begreper: oppføring, informasjonselement og nøkkel                          */
/* -------------------------------------------------------------------------- */

const TERM_KEYS = ["Solforhold", "Regnforhold", "Vind"];
const TERM_ROWS = [
  { by: "Oslo", Solforhold: "Bra", Regnforhold: "Bra", Vind: "Lite" },
  { by: "Bergen", Solforhold: "Best", Regnforhold: "Dårlig", Vind: "Middels" },
  { by: "Trondheim", Solforhold: "Bra", Regnforhold: "Bra", Vind: "Middels" },
  { by: "Tromsø", Solforhold: "Dårlig", Regnforhold: "Middels", Vind: "Mye" },
];

/** Hvilket begrep som er merket hvor: nøkkelen i Oslo, verdien i Bergen og hele Trondheim */
const TERMS = {
  nokkel: { label: "Nøkkel", color: "info", text: "Navnet på en egenskap, for eksempel Solforhold. I en tabell er det kolonneoverskriften, i en liste ledeteksten." },
  element: { label: "Informasjonselement", color: "success", text: "Én opplysning om én ting, for eksempel at Bergen har best solforhold. I en tabell er det en celle, i en liste én verdi." },
  oppforing: { label: "Oppføring", color: "warning", text: "Alt vi vet om én ting, for eksempel Trondheim. I en tabell er det en rad, i en liste ett punkt." },
};

/** Merkelapp på illustrasjonen. Den er skjult for skjermlesere, fordi forklaringen under sier det samme. */
const TermTag = ({ term }) => (
  <Tag data-size="sm" data-color={TERMS[term].color} className="term__tag" aria-hidden>{TERMS[term].label}</Tag>
);

/**
 * Begrepene artikkelen bruker i stedet for tabellbegreper. Samme data som tabell på stor skjerm og som liste på
 * liten, med de samme tre begrepene merket, så det er tydelig at de ikke er knyttet til tabellen.
 * Designsystemet har ingen komponent for merknader på en illustrasjon. Merkingen er en ramme i fargen til
 * merkelappen (Tag), laget med tokens.
 */
export function Terms({ large = false }) {
  const id = useId();
  return (
    <div className="frame__content hifi">
      <Heading level={3} data-size="sm" id={id}>Vær i byene</Heading>
      <Paragraph data-size="sm" className="meta">Fiktive data</Paragraph>
      {large ? (
        <Table data-size="sm" className="terms-table">
          <caption className="ds-sr-only">Vær i byene, én by per rad</caption>
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell scope="col">By</Table.HeaderCell>
              {TERM_KEYS.map((k) => (
                <Table.HeaderCell key={k} scope="col" data-term={k === "Solforhold" ? "nokkel" : undefined}>
                  {k === "Solforhold" && <TermTag term="nokkel" />}{k}
                </Table.HeaderCell>
              ))}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {TERM_ROWS.map((r) => (
              <Table.Row key={r.by} data-term={r.by === "Trondheim" ? "oppforing" : undefined}>
                <Table.HeaderCell scope="row">{r.by === "Trondheim" && <TermTag term="oppforing" />}{r.by}</Table.HeaderCell>
                {TERM_KEYS.map((k) => {
                  const mark = r.by === "Bergen" && k === "Solforhold";
                  return (
                    <Table.Cell key={k} data-term={mark ? "element" : undefined}>
                      {mark && <TermTag term="element" />}{r[k]}
                    </Table.Cell>
                  );
                })}
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      ) : (
        <ul className="terms-list" aria-labelledby={id}>
          {TERM_ROWS.map((r) => (
            <li key={r.by} data-term={r.by === "Trondheim" ? "oppforing" : undefined}>
              {r.by === "Trondheim" && <TermTag term="oppforing" />}
              <Heading level={4} data-size="2xs">{r.by}</Heading>
              <dl className="kv kv--over">
                {TERM_KEYS.map((k) => {
                  const key = r.by === "Oslo" && k === "Solforhold";
                  const value = r.by === "Bergen" && k === "Solforhold";
                  return (
                    <div key={k}>
                      <dt data-term={key ? "nokkel" : undefined}>{key && <TermTag term="nokkel" />}{k}</dt>
                      <dd data-term={value ? "element" : undefined}>{value && <TermTag term="element" />}{r[k]}</dd>
                    </div>
                  );
                })}
              </dl>
            </li>
          ))}
        </ul>
      )}
      <dl className="terms-legend">
        {Object.entries(TERMS).map(([key, t]) => (
          <div key={key}>
            <dt><Tag data-size="sm" data-color={t.color}>{t.label}</Tag></dt>
            <dd>{t.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
