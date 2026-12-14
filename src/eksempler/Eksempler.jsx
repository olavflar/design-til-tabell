import { Heading, Link, List, Paragraph, Tag } from "@digdir/designsystemet-react";
import HifiNav from "../components/HifiNav.jsx";
import { CASES, byNewest, Example, Small } from "../components/cases.jsx";
import CodeExample, { extract, cssBetween } from "../components/CodeExample.jsx";
import { SearchableCases, DetailsList } from "../liste/Liste.jsx";
import { Costs } from "../kort/Kort.jsx";
import { StatTable, SmallScreen, Intro as ElbilIntro, rows as elbilRows } from "../tabell/Tabell.jsx";
import { CompareStudies, CompareSideBySide, AirQuality, BulkCases, UnknownTask } from "./visninger.jsx";
import { TermsFigure, KeyFigures, FieldPicker, Weather, PowerPrices, KeyPlacement, EmptyFields, Clickable } from "./nye.jsx";
import listeSrc from "../liste/Liste.jsx?raw";
import listeCss from "../liste/liste.css?raw";
import kortSrc from "../kort/Kort.jsx?raw";
import kortCss from "../kort/kort.css?raw";
import tabellSrc from "../tabell/Tabell.jsx?raw";
import tabellCss from "../tabell/tabell.css?raw";
import eksSrc from "./visninger.jsx?raw";
import nyeSrc from "./nye.jsx?raw";
import passerSrc from "./passer.jsx?raw";
import { FORMS, TableIllustration, ListIllustration, CardIllustration } from "./passer.jsx";
import css from "./eksempler.css?raw";

/* Alle eksemplene til artikkelen «Strukturerte data på små skjermer», i samme
   rekkefølge som artikkelutkastet (Kimbo versjon C). Eksempler merket «Nytt»
   manglet i utkastet. Teksten i artikkelen skrives et annet sted. */

const sorted = [...CASES].sort(byNewest);

const New = () => <Tag data-size="sm" data-color="success">Nytt</Tag>;

/** Overskrift for ett eksempel, med merkelapp hvis det er nytt */
const H3 = ({ id, isNew, children }) => (
  <Heading level={3} data-size="sm" id={id} className="eks-h3">
    {children} {isNew && <New />}
  </Heading>
);

/** Når visningen passer, og anbefalingene, fra artikkelen */
const FormText = ({ form }) => {
  const f = FORMS[form];
  return (
    <>
      <H3 id={`passer-${form}-tittel`}>{f.title}</H3>
      <div className="passer-text">
        <div>
          <Heading level={4} data-size="2xs">{f.title} kan være greit når …</Heading>
          <List.Unordered>{f.when.map((t) => <List.Item key={t}>{t}</List.Item>)}</List.Unordered>
        </div>
        <div>
          <Heading level={4} data-size="2xs">Anbefalinger</Heading>
          <List.Unordered>{f.recs.map((t) => <List.Item key={t}>{t}</List.Item>)}</List.Unordered>
        </div>
      </div>
    </>
  );
};

const SECTIONS = [
  ["begreper", "Begreper"],
  ["passer", "Hva passer best til hva"],
  ["design", "Design og opplevelse"],
  ["samtidig", "Hva trenger brukeren å se samtidig?"],
  ["karakter", "Presenter dataene ut fra hva slags data det er"],
  ["naerhet", "Samme egenskap rett under hverandre"],
  ["nokkel", "Presenter nøkkelen"],
  ["tomme", "Tomme felter"],
  ["klikkbart", "Hva skal være klikkbart?"],
  ["endre", "Endre oppføringer"],
  ["scenarioer", "Brukerscenarioer"],
  ["mangler", "Eksempler som fortsatt mangler"],
];

export default function Eksempler() {
  return (
    <main className="art">
      <HifiNav current="Eksempler til artikkelen" />
      <header>
        <Paragraph data-size="sm" className="eyebrow">
          Mønster: Strukturerte data på små skjermer · <Tag data-size="sm" data-color="warning">Utkast</Tag>
        </Paragraph>
        <Heading level={1} data-size="lg">Eksempler til artikkelen</Heading>
        <Paragraph>
          Alle eksemplene som skal inn i artikkelen, i samme rekkefølge som artikkelutkastet. Hvert eksempel vises på
          stor og liten skjerm. Eksempler merket <New /> manglet i utkastet.
        </Paragraph>
        <nav aria-label="Deler av artikkelen">
          <List.Unordered className="toc" role="list">
            {SECTIONS.map(([id, title]) => (
              <List.Item key={id}><Link href={`#${id}`}>{title}</Link></List.Item>
            ))}
          </List.Unordered>
        </nav>
      </header>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="begreper">
        <Heading level={2} data-size="md" id="begreper">Begreper</Heading>
        <Paragraph>
          Artikkelen: I en database ligger alltid ting i en tabell. I denne artikkelen bruker vi ikke tabellbegreper, men
          dette er det vi mener.
        </Paragraph>
        <H3 isNew>Oppføring, informasjonselement og nøkkel</H3>
        <TermsFigure />
        <CodeExample snippets={[
          { label: "Illustrasjon", code: extract(nyeSrc, "TermsFigure", "TermsTable", "TermsList", "Arrow", "Arrowhead") },
          { label: "CSS", code: cssBetween(css, "Begreper", "Nøkkeltall") },
        ]} />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="passer">
        <Heading level={2} data-size="md" id="passer">Hva passer best til hva</Heading>
        <Paragraph>
          Tabell, liste og kort kan ofte vise de samme dataene. Hver visning har tekst fra artikkelen, en illustrasjon
          av anbefalingene og et eksempel på stor og liten skjerm.
        </Paragraph>

        <FormText form="tabell" />
        <figure className="ti-figure">
          <TableIllustration />
          <figcaption>Illustrasjon: anbefalingene for tabell på liten skjerm</figcaption>
        </figure>
        <Example
          id="passer-tabell"
          smallLabel="Tabell med fast første kolonne og overskriftsrad, liten skjerm"
          large={
            <div className="frame__content hifi">
              <ElbilIntro id="passer-tabell-stor" />
              <StatTable data={elbilRows} captionId="passer-tabell-stor" />
            </div>
          }
          caption="Tallene skal sammenlignes på tvers av fylker og år, så tabell passer. Første kolonne og overskriftsraden står fast, og resten ruller sideveis. Tallene er høyrejustert."
          render={(id) => <SmallScreen id={id} />}
          code={[
            { label: "Illustrasjon", code: extract(passerSrc, "TableIllustration") },
            { label: "Tabell", code: extract(tabellSrc, "StatTable", "ScrollArea") },
          ]}
        />

        <FormText form="liste" />
        <figure className="ti-figure">
          <ListIllustration />
          <figcaption>Illustrasjon: anbefalingene for liste på liten skjerm</figcaption>
        </figure>
        <Example
          id="passer-liste"
          smallLabel="Liste med tydelig tittel og ekspander, liten skjerm"
          large={<Small id="passer-liste-stor"><DetailsList items={sorted} labelledBy="passer-liste-stor" /></Small>}
          caption="Brukeren leser én sak av gangen og trenger ikke sammenligne, så liste passer. Den ser nesten lik ut på stor og liten skjerm. Tittelen er tydelig, med få opplysninger under, og resten ligger i en ekspander (Details)."
          render={(id) => <Small id={id}><DetailsList items={sorted} labelledBy={id} /></Small>}
          code={[
            { label: "Illustrasjon", code: extract(passerSrc, "ListIllustration") },
            { label: "Liste", code: extract(listeSrc, "DetailsList") },
          ]}
        />

        <FormText form="kort" />
        <figure className="ti-figure">
          <CardIllustration />
          <figcaption>Illustrasjon: anbefalingene for kort på liten skjerm</figcaption>
        </figure>
        <Example
          id="passer-kort"
          smallLabel="Kort med handlinger, liten skjerm"
          large={<Costs large />}
          caption="Hver kostnad har flere opplysninger og egne handlinger, så kort passer på liten skjerm. Tittel, beløp og handlinger står på samme sted i alle kortene. På stor skjerm er det en tabell, fordi det er plass til å sammenligne."
          render={() => <Costs />}
          code={[
            { label: "Illustrasjon", code: extract(passerSrc, "CardIllustration") },
            { label: "Kort", code: extract(kortSrc, "CostCards", "Costs") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="design">
        <Heading level={2} data-size="md" id="design">Design og opplevelse</Heading>
        <Paragraph>
          Artikkelen: Vis det viktigste som en kort tekst, en enkel visualisering eller nøkkeltall, før rådataene.
        </Paragraph>
        <H3 isNew>Nøkkeltall og kort tekst før tabellen</H3>
        <Example
          id="nokkeltall"
          smallLabel="Nøkkeltall før tabellen, liten skjerm"
          large={<KeyFigures large />}
          caption="En setning og tre nøkkeltall svarer på det de fleste lurer på. Alle tallene ligger i en tabell under. På liten skjerm er tabellen lukket (Details), på stor skjerm står den åpen."
          render={() => <KeyFigures />}
          code={[
            { label: "Visning", code: extract(nyeSrc, "KeyFigures") },
            { label: "CSS", code: cssBetween(css, "Nøkkeltall", "Ledetekst og verdi") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="samtidig">
        <Heading level={2} data-size="md" id="samtidig">Hva trenger brukeren å se samtidig?</Heading>
        <Paragraph>
          Artikkelen: Sekundær informasjon kan hentes frem på fire måter: på en ny side eller i en dialog, i et
          trekkspill i oppføringen, med hurtigvalg som justerer hvilke opplysninger som vises, eller ved å la brukeren
          rulle sideveis.
        </Paragraph>

        <H3>Trekkspill i oppføringen</H3>
        <Example
          id="detaljer"
          smallLabel="Liste med detaljer ved behov, liten skjerm"
          caption="Navn og status er alltid synlige. Resten ligger under «Detaljer om saken», som etikett og verdi."
          render={(id) => <Small id={id}><DetailsList items={sorted} labelledBy={id} /></Small>}
          code={[
            { label: "Liste", code: extract(listeSrc, "DetailsList") },
            { label: "CSS", code: cssBetween(listeCss, "Detaljer ved behov", "Søk og filter") },
          ]}
        />

        <H3 isNew>Hurtigvalg for hvilke opplysninger som vises</H3>
        <Example
          id="hurtigvalg"
          smallLabel="Velg hva som vises, liten skjerm"
          large={<FieldPicker large />}
          caption="Brukeren velger selv hvilke opplysninger som vises, med Chip i en Fieldset. Navnet på saken står alltid. På stor skjerm blir valgene kolonner, på liten skjerm linjer i oppføringen. Antallet som vises, leses opp av skjermleser."
          render={() => <FieldPicker />}
          code={[
            { label: "Visning", code: extract(nyeSrc, "FieldPicker") },
            { label: "CSS", code: cssBetween(css, "Ledetekst og verdi", "Nøkkelen vist") },
          ]}
        />

        <Paragraph>
          Ny side eller dialog: se <Link href="liste.html">Liste med mer informasjon i dialog</Link>. Rulle sideveis:
          se <Link href="#naerhet">Samme egenskap rett under hverandre</Link>.
        </Paragraph>
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="karakter">
        <Heading level={2} data-size="md" id="karakter">Presenter dataene ut fra hva slags data det er</Heading>
        <Paragraph>
          Artikkelen: Ren tekst eller tall, kjente ikoner, enkle trendgrafer og små repetisjoner. Designsystemet har ingen
          komponent for grafer. Grafene i eksemplene er laget for prototypen.
        </Paragraph>

        <H3>Trendgraf</H3>
        <Example
          id="avvik"
          smallLabel="Liste med avvik og trendgraf, liten skjerm"
          large={<AirQuality large />}
          caption="Trendgrafen viser utviklingen, og ordet ved siden av sier den med tekst. Teksten over sier hvor mange som er over grenseverdien. De er sortert først og har en merkelapp med tekst."
          render={() => <AirQuality />}
          code={[
            { label: "Visning", code: extract(eksSrc, "AirQuality", "Sparkline", "Level") },
            { label: "CSS", code: cssBetween(css, "Trendgraf", "Avkryssing") },
          ]}
        />

        <H3 id="symboler" isNew>Piktogrammer og symboler</H3>
        <Example
          id="symboler-eks"
          smallLabel="Værvarsel med symboler, liten skjerm"
          large={<Weather large />}
          caption="Værsymbolene erstatter en tekstkolonne og kan tolkes i ett blikk. Hvert symbol har tekst for skjermlesere. Siden vi ikke vet om brukeren vil ha et raskt overblikk eller alle tallene, er det to visninger på liten skjerm: «Kort fortalt» og «Alle tall». Symbolene er ikoner fra Aksel. Designsystemet har ikke egne værsymboler."
          render={() => <Weather />}
          code={[
            { label: "Visning", code: extract(nyeSrc, "Symbol", "Weather") },
            { label: "CSS", code: cssBetween(css, "Værvarsel", "Små repetisjoner") },
          ]}
        />

        <H3 id="repetisjoner" isNew>Små repetisjoner</H3>
        <Example
          id="repetisjoner-eks"
          smallLabel="Strømpris per område, liten skjerm"
          large={<PowerPrices large />}
          caption="Én lik figur per prisområde, med samme skala, så øyet bare ser på forskjellene. Figuren er bare visuell. Teksten sier snitt, billigste og dyreste time. På liten skjerm står to figurer i bredden."
          render={() => <PowerPrices />}
          code={[
            { label: "Visning", code: extract(nyeSrc, "DayChart", "PowerPrices") },
            { label: "CSS", code: cssBetween(css, "Små repetisjoner", "Klikkbart") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="naerhet">
        <Heading level={2} data-size="md" id="naerhet">Samme egenskap rett under hverandre</Heading>
        <Paragraph>
          Artikkelen: Som hovedregel anbefales ikke sideveis rulling, men når brukeren sammenligner oppføringer eller ser
          etter trender, kan det være viktig at samme egenskap står rett under hverandre.
        </Paragraph>

        <H3>Tabell som ruller sideveis</H3>
        <Example
          id="mange"
          smallLabel="Tabell som ruller sideveis, liten skjerm"
          large={
            <div className="frame__content hifi">
              <ElbilIntro id="mange-large" />
              <StatTable data={elbilRows} captionId="mange-large" />
            </div>
          }
          caption="Første kolonne og overskriftsraden står fast, og resten ruller sideveis. Skygge ved den faste kolonnen og en toning til høyre viser at det er mer innhold."
          render={(id) => <SmallScreen id={id} />}
          code={[
            { label: "Tabell", code: extract(tabellSrc, "StatTable", "ScrollArea") },
            { label: "CSS", code: cssBetween(tabellCss, "Rulleflaten", "Snudd tabell") },
          ]}
        />

        <H3>Snudd tabell med to valgte alternativer</H3>
        <Example
          id="fa"
          smallLabel="Snudd tabell med to valgte studier, liten skjerm"
          large={<CompareStudies large />}
          caption="På stor skjerm står hver studie på sin rad. På liten skjerm er tabellen snudd: egenskapene går nedover, og brukeren bytter studie rett i kolonneoverskriften. Bryteren skjuler egenskapene som er like. Et hint står fast nederst i vinduet til hele tabellen er vist, så det er tydelig at den fortsetter nedover. Designsystemet har ingen rulleindikator, så hintet er laget med tokens."
          render={() => <CompareStudies />}
          code={[
            { label: "Tabell", code: extract(eksSrc, "CompareStudies", "StudyPicker", "useSeenEnd", "differing") },
            { label: "CSS", code: cssBetween(css, "Snudd tabell", "Side om side") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="nokkel">
        <Heading level={2} data-size="md" id="nokkel">Presenter nøkkelen</Heading>
        <Paragraph>
          Artikkelen: Nøkkelen kan utelates, stå som kolonneoverskrift, til venstre for verdien, over verdien eller foran
          verdien, som tekst eller ikon.
        </Paragraph>
        <H3 isNew>Samme oppføringer med nøkkelen på seks måter</H3>
        <Example
          id="nokkelen"
          smallLabel="Seks plasseringer av nøkkelen, liten skjerm"
          large={<KeyPlacement large />}
          caption="Kolonneoverskrifter er en tabell. De andre er lister der hver oppføring har ledetekst og verdi i en dl, så skjermlesere får vite hva verdien er, også når ledeteksten er et ikon."
          render={() => <KeyPlacement />}
          code={[
            { label: "Visning", code: extract(nyeSrc, "KeyPlacement") },
            { label: "CSS", code: cssBetween(css, "Ledetekst og verdi", "Værvarsel") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="tomme">
        <Heading level={2} data-size="md" id="tomme">Tomme felter</Heading>
        <Paragraph>
          Artikkelen: Skal tomme felter vises som tomme, med strek, med tekst eller ikke i det hele tatt?
        </Paragraph>
        <H3 isNew>Strek, tekst eller skjult</H3>
        <Example
          id="tomme-felter"
          smallLabel="Tomme felter, liten skjerm"
          large={<EmptyFields large />}
          caption="Bytt mellom de tre måtene. Streken er bare visuell, så skjermlesere får «Ikke oppgitt». Skjules feltet, får oppføringene ulik form og blir vanskeligere å sammenligne. I en tabell kan en celle ikke skjules, så «Skjul» gir en tom celle. Null ledige plasser er en verdi, ikke et tomt felt."
          render={() => <EmptyFields />}
          code={[
            { label: "Visning", code: extract(nyeSrc, "Empty", "EmptyFields") },
            { label: "CSS", code: cssBetween(css, "Ledetekst og verdi", "Nøkkelen vist") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="klikkbart">
        <Heading level={2} data-size="md" id="klikkbart">Hva skal være klikkbart?</Heading>
        <Paragraph>
          Artikkelen: Hele oppføringen, bare en knapp, bare en lenke, eller både oppføringen og knapper.
        </Paragraph>
        <H3 isNew>Fire måter å gjøre en oppføring klikkbar</H3>
        <Example
          id="klikk"
          smallLabel="Hva er klikkbart, liten skjerm"
          large={<Clickable large />}
          caption="Bytt mellom de fire måtene. Card med en lenke i overskriften gjør hele kortet klikkbart, og klikk på en knapp i kortet går ikke videre til lenken. Hver oppføring har aldri to lenker til samme sted."
          render={() => <Clickable />}
          code={[
            { label: "Visning", code: extract(nyeSrc, "Clickable") },
            { label: "CSS", code: cssBetween(css, "Klikkbart") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="endre">
        <Heading level={2} data-size="md" id="endre">Endre oppføringer</Heading>
        <Paragraph>
          Artikkelen: Når det er viktig å endre flere samtidig, for eksempel status på flere saker, tilby avkrysningsbokser.
        </Paragraph>

        <H3>Én om gangen</H3>
        <Example
          id="endre-en"
          smallLabel="Kort med handlinger, liten skjerm"
          large={<Costs large />}
          caption="Endre og Slett står nederst i kortet. Slett ber om bekreftelse. Endre og «Legg til kostnad» åpner et skjema i en dialog. Når brukeren lagrer, sier en melding hva som skjedde, og fokus går tilbake til knappen."
          render={() => <Costs />}
          code={[
            { label: "Kort", code: extract(kortSrc, "CostCards", "EditButton", "DeleteButton") },
            { label: "Skjema", code: extract(kortSrc, "CostForm", "parseKr") },
            { label: "Siden", code: extract(kortSrc, "Costs") },
            { label: "CSS", code: cssBetween(kortCss, "Med handlinger", "Stor skjerm") },
          ]}
        />

        <H3>Flere samtidig</H3>
        <Example
          id="flere"
          smallLabel="Velg flere og arkiver, liten skjerm"
          large={<BulkCases large />}
          caption="Hver oppføring har en avkrysningsboks, og «Velg alle» står øverst. Handlingen står fast nederst og sier hvor mange som er valgt. Knappen er aldri deaktivert: uten valg sier teksten hva brukeren må gjøre."
          render={() => <BulkCases />}
          code={[
            { label: "Visning", code: extract(eksSrc, "BulkCases") },
            { label: "CSS", code: cssBetween(css, "Avkryssing", "Småbilder") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="scenarioer">
        <Heading level={2} data-size="md" id="scenarioer">Brukerscenarioer</Heading>

        <H3>Finne en spesifikk oppføring blant flere</H3>
        <Example
          id="finne"
          smallLabel="Liste med søk og filter, liten skjerm"
          large={<SearchableCases id="finne-large" large />}
          caption="På stor skjerm er det en tabell, på liten skjerm en liste. Søk, sortering og filter virker likt i begge, og antall treff leses opp av skjermleser."
          render={(id) => <SearchableCases id={id} />}
          code={[
            { label: "Liste", code: extract(listeSrc, "SearchableCases") },
            { label: "CSS", code: cssBetween(listeCss, "Søk og filter", "Dialog-knapp") },
          ]}
        />
        <Paragraph>
          Med mange filtre: se <Link href="filter.html">Filtrering</Link>.
        </Paragraph>

        <H3>Sammenligne et mindre utvalg med flere egenskaper</H3>
        <Example
          id="fa-side"
          smallLabel="To studier side om side i grupper, liten skjerm"
          large={<CompareSideBySide large />}
          caption="Hver kolonne er én studie. Nedtrekkslistene står fast øverst når brukeren ruller. Hurtigvisningen viser de viktigste tallene stort, og resten står i grupper med ledeteksten over verdien. En strek betyr at studiet ikke har det."
          render={() => <CompareSideBySide />}
          code={[
            { label: "Visning", code: extract(eksSrc, "CompareSideBySide") },
            { label: "CSS", code: cssBetween(css, "Side om side", "Trendgraf") },
          ]}
        />

        <H3>Vi vet ikke hva brukeren skal gjøre</H3>
        <Paragraph>
          To visninger av de samme dataene: se værvarselet under <Link href="#symboler">Piktogrammer og symboler</Link>.
        </Paragraph>

        <H3>Virksomheten vil dele data uten å vite hva de skal brukes til</H3>
        <Example
          id="ukjent"
          smallLabel="Ferdige visninger og alle data, liten skjerm"
          large={<UnknownTask />}
          caption="Tre visninger svarer på hvert sitt spørsmål: hvor er det billigst nå, hvordan har prisene utviklet seg, og alle data. Når det er god plass, står visningene side om side. På liten skjerm blir de faner. Alle data kan lastes ned."
          render={() => <UnknownTask />}
          code={[
            { label: "Visninger", code: extract(eksSrc, "UnknownTask", "useWide", "MiniChart", "downloadCsv") },
            { label: "CSS", code: cssBetween(css, "Småbilder", "---------- Nye eksempler") },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      <section aria-labelledby="mangler">
        <Heading level={2} data-size="md" id="mangler">Eksempler som fortsatt mangler</Heading>
        <Paragraph>Disse delene av utkastet har ennå ikke eget eksempel:</Paragraph>
        <List.Unordered>
          <List.Item>
            <strong>Bilder:</strong> hvor stort et bilde skal være mot de andre opplysningene. Trenger ekte bilder.
          </List.Item>
          <List.Item>
            <strong>Prioriter informasjonen:</strong> hierarki med størrelse, farge og vekt. Delvis vist i{" "}
            <Link href="kort.html">Kort, mer kompakt</Link>.
          </List.Item>
          <List.Item>
            <strong>Flere oppføringer sideveis:</strong> delvis vist i <Link href="#repetisjoner">Små repetisjoner</Link>,
            der to figurer står i bredden.
          </List.Item>
          <List.Item>
            <strong>Repetisjon:</strong> utkastet har ingen tekst ennå.
          </List.Item>
          <List.Item>
            <strong>Sideveis rulling med mobilen på tvers:</strong> utkastet foreslår å anbefale det, men det er ikke
            bestemt ennå.
          </List.Item>
        </List.Unordered>
      </section>
    </main>
  );
}
