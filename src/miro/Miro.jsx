import { useEffect, useRef } from "react";
import { Heading, Link, Paragraph, Table } from "@digdir/designsystemet-react";
import { TableIllustration, ListIllustration, CardIllustration } from "../eksempler/passer.jsx";
import { BrowserFrame, PhoneFrame } from "../components/DeviceFrame.jsx";
import { CASES, byNewest, Intro, CaseTable, Small } from "../components/cases.jsx";
import { SearchableCases, DetailsList } from "../liste/Liste.jsx";
import { Costs } from "../kort/Kort.jsx";
import { StatTable, SmallScreen, Intro as ElbilIntro, rows as elbilRows } from "../tabell/Tabell.jsx";
import { CompareStudies, CompareSideBySide, AirQuality, BulkCases, UnknownTask } from "../eksempler/visninger.jsx";
import { TermsFigure, KeyFigures, FieldPicker, Weather, PowerPrices, KeyPlacement, EmptyFields, Clickable } from "../eksempler/nye.jsx";

/* Ett og ett eksempel fra eksempelsiden, så de kan lenkes til og bygges inn i Miro.
   - miro.html                          oversikt med lenker til alle eksemplene
   - miro.html?eks=fa&visning=mobil     bare liten skjerm
   - miro.html?eks=fa&visning=begge     liten og stor skjerm side om side
   - miro.html?eks=fa&bredde=390        én bredde i full høyde, til bildene fra scripts/miro-bilder.mjs */

const sorted = [...CASES].sort(byNewest);

/** Samme eksempler og samme rekkefølge som på eksempelsiden */
export const EXAMPLES = {
  begreper: { title: "Begreper: oppføring, informasjonselement og nøkkel", figure: () => <TermsFigure /> },
  "tabell-illustrasjon": { title: "Hva passer best: tabell (illustrasjon)", figure: () => <div className="ti-figure"><TableIllustration /></div> },
  "liste-illustrasjon": { title: "Hva passer best: liste (illustrasjon)", figure: () => <div className="ti-figure"><ListIllustration /></div> },
  "kort-illustrasjon": { title: "Hva passer best: kort (illustrasjon)", figure: () => <div className="ti-figure"><CardIllustration /></div> },
  nokkeltall: { title: "Nøkkeltall og kort tekst før tabellen", large: () => <KeyFigures large />, small: () => <KeyFigures /> },
  detaljer: {
    title: "Trekkspill i oppføringen",
    large: (id) => (
      <div className="frame__content hifi">
        <Intro id={id} total={CASES.length} />
        <CaseTable items={sorted} labelledBy={id} />
      </div>
    ),
    small: (id) => <Small id={id}><DetailsList items={sorted} labelledBy={id} /></Small>,
  },
  hurtigvalg: { title: "Hurtigvalg for hvilke opplysninger som vises", large: () => <FieldPicker large />, small: () => <FieldPicker /> },
  avvik: { title: "Trendgraf", large: () => <AirQuality large />, small: () => <AirQuality /> },
  symboler: { title: "Piktogrammer og symboler", large: () => <Weather large />, small: () => <Weather /> },
  repetisjoner: { title: "Små repetisjoner", large: () => <PowerPrices large />, small: () => <PowerPrices /> },
  mange: {
    title: "Tabell som ruller sideveis",
    large: (id) => (
      <div className="frame__content hifi">
        <ElbilIntro id={id} />
        <StatTable data={elbilRows} captionId={id} />
      </div>
    ),
    small: (id) => <SmallScreen id={id} />,
  },
  fa: { title: "Snudd tabell med to valgte alternativer", large: () => <CompareStudies large />, small: () => <CompareStudies /> },
  nokkelen: { title: "Nøkkelen vist på seks måter", large: () => <KeyPlacement large />, small: () => <KeyPlacement /> },
  tomme: { title: "Tomme felter: strek, tekst eller skjult", large: () => <EmptyFields large />, small: () => <EmptyFields /> },
  klikk: { title: "Fire måter å gjøre en oppføring klikkbar", large: () => <Clickable large />, small: () => <Clickable /> },
  endre: { title: "Endre oppføringer én om gangen", large: () => <Costs large />, small: () => <Costs /> },
  flere: { title: "Endre flere oppføringer samtidig", large: () => <BulkCases large />, small: () => <BulkCases /> },
  finne: {
    title: "Finne en spesifikk oppføring blant flere",
    large: (id) => <SearchableCases id={id} large />,
    small: (id) => <SearchableCases id={id} />,
  },
  "fa-side": { title: "Sammenligne et mindre utvalg med flere egenskaper", large: () => <CompareSideBySide large />, small: () => <CompareSideBySide /> },
  ukjent: { title: "Dele data uten å vite hva de skal brukes til", large: () => <UnknownTask />, small: () => <UnknownTask /> },
};

const PHONE = 390;
const DESKTOP = 1280;

export default function Miro() {
  const params = new URLSearchParams(location.search);
  const key = params.get("eks");
  const eks = EXAMPLES[key];
  if (!key) return <Overview />;
  if (!eks) return <Paragraph style={{ padding: "var(--ds-size-6)" }}>Ukjent eksempel. Se <Link href="miro.html">alle eksemplene</Link>.</Paragraph>;
  if (eks.figure) return <Figure eks={eks} />;
  if (params.get("bredde")) return <Shot eks={eks} id={`miro-${key}`} width={Number(params.get("bredde"))} />;
  return <Live eks={eks} id={`miro-${key}`} both={params.get("visning") === "begge"} />;
}

/** Eksempelet til bruk i Miro. Rammene har vanlig skjermhøyde, og alt kan klikkes. */
function Live({ eks, id, both }) {
  useEffect(() => { document.title = `${eks.title} – eksempel`; }, [eks]);
  return (
    <main className="miro-live" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "var(--ds-size-8)", padding: "var(--ds-size-6)" }}>
      <h1 className="ds-sr-only">{eks.title}</h1>
      <PhoneFrame width={PHONE} height={844} label="Liten skjerm">{eks.small(`${id}-liten`)}</PhoneFrame>
      {both && <BrowserFrame width={DESKTOP} height={800} label="Stor skjerm">{eks.large(`${id}-stor`)}</BrowserFrame>}
    </main>
  );
}

/** Illustrasjoner har ingen enhetsramme og ser like ut i alle bredder */
function Figure({ eks }) {
  useEffect(() => { document.title = `${eks.title} – illustrasjon`; document.body.dataset.ferdig = "ja"; }, [eks]);
  return (
    <main className="miro-shot" style={{ padding: "var(--ds-size-6)", maxWidth: "60rem" }}>
      <h1 className="ds-sr-only">{eks.title}</h1>
      {eks.figure()}
    </main>
  );
}

/** Én bredde i full høyde, så hele eksempelet kommer med på bildet */
function Shot({ eks, id, width }) {
  const ref = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => {
      const frame = ref.current?.querySelector(".frame");
      const screen = frame?.querySelector(".frame__screen");
      if (!frame || !screen) return;
      // Gjør rammen lav først, så scrollHeight måler innholdet og ikke rammen
      frame.style.setProperty("--frame-height", "300px");
      const chrome = frame.offsetHeight - screen.clientHeight;
      frame.style.setProperty("--frame-height", `${chrome + screen.scrollHeight}px`);
      document.body.dataset.ferdig = "ja";
    }, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div ref={ref} style={{ padding: "var(--ds-size-6)", width: `${width}px` }} className="miro-shot">
      {width < 600
        ? <PhoneFrame width={width} height={5000} label="Liten skjerm">{eks.small(id)}</PhoneFrame>
        : <BrowserFrame width={width} height={5000} label="Stor skjerm">{eks.large(id)}</BrowserFrame>}
    </div>
  );
}

/** Oversikt med to lenker per eksempel, til å lime inn i Miro */
function Overview() {
  const base = new URL("miro.html", location.href).href;
  return (
    <main style={{ display: "flex", flexDirection: "column", gap: "var(--ds-size-4)", padding: "var(--ds-size-6)", maxWidth: "60rem" }}>
      <Heading level={1} data-size="md">Eksemplene til Miro</Heading>
      <Paragraph>
        Hvert eksempel har to adresser: bare liten skjerm, eller liten og stor skjerm side om side. Lim adressen inn som
        lenke på bildet i Miro, eller bygg den inn på tavla. Alle eksemplene ligger også
        på <Link href="eksempler.html">eksempelsiden</Link>.
      </Paragraph>
      <Table data-size="sm" zebra>
        <caption>Lenker til eksemplene, i samme rekkefølge som på eksempelsiden</caption>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell scope="col">Eksempel</Table.HeaderCell>
            <Table.HeaderCell scope="col">Bare mobil</Table.HeaderCell>
            <Table.HeaderCell scope="col">Mobil og desktop</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {Object.entries(EXAMPLES).map(([key, eks]) => (
            <Table.Row key={key}>
              <Table.HeaderCell scope="row">{eks.title}</Table.HeaderCell>
              <Table.Cell><Link href={`${base}?eks=${key}&visning=mobil`}>Mobil<span className="ds-sr-only">: {eks.title}</span></Link></Table.Cell>
              <Table.Cell><Link href={`${base}?eks=${key}&visning=begge`}>Mobil og desktop<span className="ds-sr-only">: {eks.title}</span></Link></Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </main>
  );
}
