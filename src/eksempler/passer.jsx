import { Arrow, Arrowhead } from "./nye.jsx";

/* Hva passer best til hva: tekst og forklaringsillustrasjoner for tabell, liste og kort.
   Illustrasjonene er SVG med farger og skrift fra Designsystemet, med piler fra merkelappene
   til det de forklarer. Designsystemet har ingen komponent for forklarende illustrasjoner. */

export const FORMS = {
  tabell: {
    title: "Tabell",
    when: [
      "brukeren primært skal sammenligne verdier på tvers av rader og kolonner i et stort datasett",
      "relasjonen mellom attributter og verdier er viktig for at brukeren skal forstå informasjonen",
      "datasettet består av kortfattede attributter og verdier, for eksempel tall",
      "antall attributter (kolonner) er begrenset, slik at tabellen kan vises innenfor tilgjengelig bredde uten horisontal rulling eller vesentlig redusert lesbarhet.",
    ],
    recs: [
      "sett første kolonne og første rad (attributtene) som faste når tabellen krever rulling",
      "vurder søk, sortering og filtrering for å redusere et omfattende datasett",
      "prioriter de viktigste attributtene (kolonnene) først, slik at de er synlige uten rulling",
      "bruk korte og tydelige kolonneoverskrifter, med linjeskift om nødvendig",
      "bruk linjebryting fremfor å forkorte (trunkere) tekst",
      "bruk tabellens innebygde struktur til å vise sammenhenger, fremfor å legge informasjon inn i komplekse celleoppsett",
      "vurder å gjøre radene ekspanderbare, slik at noen attributter kan ligge skjult og vises i en mer oversiktlig visning, som et kort",
      "vurder om liste eller kort kan være bedre alternativer.",
    ],
  },
  liste: {
    title: "Liste",
    when: [
      "brukeren skal se gjennom mange informasjonsobjekter (rader eller linjer) nedover",
      "brukeren primært skal lese ett informasjonsobjekt av gangen",
      "brukeren ikke har behov for å sammenligne på tvers av datasettet",
      "hvert informasjonsobjekt primært består av en tittel og noen få eller ingen andre attributter",
      "datasettet preges av lengre tekstelementer eller setninger",
      "datasettet har en naturlig, kronologisk rekkefølge",
      "datasettet skal fungere godt på tvers av skjermstørrelser uten spesielle tilpasninger.",
    ],
    recs: [
      "gjør listen lettlest ved at tittelen skiller seg tydelig fra de andre attributtene (skriftstørrelse, -vekt eller -farge)",
      "unngå for mange andre attributter i tillegg til tittelen",
      "vurder søk, sortering og filtrering dersom datasettet er omfattende",
      "bruk ekspander til å skjule og vise mindre viktig informasjon",
      "vurder om listen kan deles opp i flere lister dersom datasettet er omfattende",
      "dersom utgangspunktet er en tabell laget for stor skjerm, vurder om den kan gjøres om til en liste, slik at visningen blir tilnærmet lik på alle skjermstørrelser.",
    ],
  },
  kort: {
    title: "Kort",
    when: [
      "brukeren primært skal fokusere på én oppføring av gangen",
      "det er viktig at datasettet skiller seg tydelig ut fra annet innhold",
      "hver oppføring (informasjonsobjekt) inneholder flere attributter som bør presenteres samlet",
      "datasettet inneholder større visuelle elementer, som bilder og illustrasjoner",
      "datasettet ikke er veldig omfattende",
      "hver oppføring inneholder handlinger, for eksempel rediger, slett eller åpne",
      "innholdet skal fungere godt på tvers av skjermstørrelser uten spesielle tilpasninger.",
    ],
    recs: [
      "skap et tydelig visuelt hierarki i kortet, slik at den viktigste informasjonen og eventuelle handlinger er lette å fange opp",
      "begrens antall egenskaper i hvert kort til det brukeren trenger for å løse oppgaven sin",
      "bruk ekspanderbar visning eller lenke til detaljvisning fremfor å fylle kortet med for mye innhold",
      "behold et konsekvent oppsett mellom kortene (for eksempel lik plassering av tittel, status og handlinger), slik at de er lette å skanne",
      "vurder søk, sortering eller filtrering dersom antall kort blir stort",
      "vurder om liste eller tabell kan være bedre alternativer dersom kortene gir mye vertikal rulling.",
    ],
  },
};

/* Felles for tegningene: en skjerm i midten og merkelapper på begge sider */
const SX = 250; // venstre kant på skjermen
const SW = 320; // bredden på skjermen
const L = (x, y, text, anchor = "start") => <text className="ti__label" x={x} y={y} textAnchor={anchor}>{text}</text>;
const T = ({ x, y, cls = "ti__cell", anchor, children }) => <text className={cls} x={x} y={y} textAnchor={anchor}>{children}</text>;

/** Tabell på liten skjerm: fast overskriftsrad og første kolonne, ekspanderbar rad og mer innhold til høyre */
export function TableIllustration() {
  const top = 70; // øvre kant på skjermen
  const cols = [SX + 12, SX + 112, SX + 212, SX + 302]; // venstre kant per kolonne
  const colW = [100, 100, 90, 90];
  const headH = 48;
  const rowH = 36;
  const y0 = top + 16; // øvre kant på tabellen
  const rows = [
    ["Agder", "1 461", "18 %", "+5 %"],
    ["Akershus", "1 511", "21 %", "+7 %"],
    ["Buskerud", "1 532", "19 %", "+5 %"],
    ["Finnmark", "1 582", "12 %", "+7 %"],
  ];
  const open = 2; // raden som er utvidet
  const detailH = 56;
  const rowY = (i) => y0 + headH + i * rowH + (i > open ? detailH : 0);
  const bottom = rowY(rows.length);
  return (
    <svg className="ti" viewBox={`0 0 860 ${bottom + 100}`} role="img" aria-labelledby="ti-passer-tabell">
      <title id="ti-passer-tabell">
        Tabell på liten skjerm. Overskriftsraden og første kolonne står fast. Overskriftene er korte og brytes over to
        linjer. De viktigste kolonnene står først, og resten ruller sideveis. Én rad er utvidet og viser flere
        opplysninger.
      </title>
      <Arrowhead id="ti-pil-passer-tabell" />
      <defs>
        <clipPath id="ti-klipp-tabell"><rect x={SX} y={top} width={SW} height={bottom - top + 24} rx="16" /></clipPath>
        <linearGradient id="ti-toning-tabell" x1="0" x2="1">
          <stop offset="0" className="ti__fade-start" />
          <stop offset="1" className="ti__fade-end" />
        </linearGradient>
      </defs>
      <rect className="ti__frame" x={SX} y={top} width={SW} height={bottom - top + 24} rx="16" />
      <g clipPath="url(#ti-klipp-tabell)">
        {/* Fast overskriftsrad og første kolonne */}
        <rect className="ti__fixed" x={cols[0]} y={y0} width={cols[3] + colW[3] - cols[0]} height={headH} />
        <rect className="ti__fixed" x={cols[0]} y={y0} width={colW[0]} height={bottom - y0} />
        <line className="ti__rule--head" x1={cols[0]} x2={SX + SW} y1={y0 + headH} y2={y0 + headH} />
        <line className="ti__rule--head" x1={cols[1]} x2={cols[1]} y1={y0} y2={bottom} />
        <T x={cols[0] + 8} y={y0 + 30} cls="ti__head">Fylke</T>
        <T x={cols[1] + colW[1] - 10} y={y0 + 20} cls="ti__head" anchor="end">Nye</T>
        <T x={cols[1] + colW[1] - 10} y={y0 + 38} cls="ti__head" anchor="end">elbiler</T>
        <T x={cols[2] + colW[2] - 10} y={y0 + 30} cls="ti__head" anchor="end">Andel</T>
        <T x={cols[3] + colW[3] - 10} y={y0 + 30} cls="ti__head" anchor="end">Endring</T>
        {rows.map((r, i) => (
          <g key={r[0]}>
            <line className="ti__rule" x1={cols[0]} x2={SX + SW} y1={rowY(i) + rowH} y2={rowY(i) + rowH} />
            <T x={cols[0] + 8} y={rowY(i) + 23} cls="ti__head">{i === open ? "▾ " : "▸ "}{r[0]}</T>
            {r.slice(1).map((v, c) => <T key={c} x={cols[c + 1] + colW[c + 1] - 10} y={rowY(i) + 23} anchor="end">{v}</T>)}
          </g>
        ))}
        {/* Utvidet rad */}
        <rect className="ti__detail" x={cols[0]} y={rowY(open) + rowH} width={SW - 12} height={detailH} />
        <T x={cols[0] + 14} y={rowY(open) + rowH + 22} cls="ti__key">Ladepunkter</T>
        <T x={cols[0] + 150} y={rowY(open) + rowH + 22}>412</T>
        <T x={cols[0] + 14} y={rowY(open) + rowH + 44} cls="ti__key">Snitt per måned</T>
        <T x={cols[0] + 150} y={rowY(open) + rowH + 44}>128</T>
        <rect x={SX + SW - 44} y={y0} width="44" height={bottom - y0} fill="url(#ti-toning-tabell)" />
      </g>

      <Arrow marker="ti-pil-passer-tabell" from={[cols[1] + 60, 34]} to={[cols[1] + 60, y0 + 4]} bend={0} />
      {L(cols[1] + 60, 26, "Korte overskrifter med linjeskift", "middle")}

      <Arrow marker="ti-pil-passer-tabell" bend={0} from={[200, y0 + headH / 2]} to={[cols[0] - 4, y0 + headH / 2]} />
      {L(194, y0 + headH / 2 + 5, "Fast overskriftsrad", "end")}

      <Arrow marker="ti-pil-passer-tabell" bend={0} from={[200, rowY(1) + 18]} to={[cols[0] - 4, rowY(1) + 18]} />
      {L(194, rowY(1) + 23, "Fast første kolonne", "end")}

      <Arrow marker="ti-pil-passer-tabell" bend={0} from={[200, rowY(open) + rowH + detailH / 2]} to={[cols[0] - 4, rowY(open) + rowH + detailH / 2]} />
      {L(194, rowY(open) + rowH + detailH / 2 - 4, "Rad som kan utvides,", "end")}
      {L(194, rowY(open) + rowH + detailH / 2 + 16, "med flere opplysninger", "end")}

      <Arrow marker="ti-pil-passer-tabell" bend={0} from={[SX + SW + 40, rowY(1) + 18]} to={[SX + SW - 6, rowY(1) + 18]} />
      {L(SX + SW + 46, rowY(1) + 13, "Mer innhold til høyre,")}
      {L(SX + SW + 46, rowY(1) + 33, "brukeren ruller sideveis")}

      <Arrow marker="ti-pil-passer-tabell" from={[cols[1] + 60, bottom + 60]} to={[cols[1] + 60, bottom + 4]} bend={0} />
      {L(cols[1] + 60, bottom + 80, "Viktigste kolonner først", "middle")}
    </svg>
  );
}

/** Liste på liten skjerm: søk og filter, tydelig tittel, få andre opplysninger og en ekspander */
export function ListIllustration() {
  const top = 20;
  const x = SX + 16;
  const w = SW - 32;
  const items = [
    ["Søknad om byggetillatelse", "Mottatt 9. des. · Under behandling"],
    ["Klage på vedtak", "Mottatt 4. des. · Venter på svar"],
    ["Endring av adresse", "Mottatt 2. des. · Ferdig"],
    ["Søknad om skjenkebevilling", "Mottatt 28. nov. · Under behandling"],
  ];
  const open = 2;
  const itemH = 64;
  const detailH = 52;
  const listTop = top + 112;
  const itemY = (i) => listTop + i * itemH + (i > open ? detailH : 0);
  const bottom = itemY(items.length) + 12;
  return (
    <svg className="ti" viewBox={`0 0 860 ${bottom + 20}`} role="img" aria-labelledby="ti-passer-liste">
      <title id="ti-passer-liste">
        Liste på liten skjerm. Øverst er søk og filter. Hver oppføring har en tydelig tittel og én linje med få andre
        opplysninger i dempet tekst. Én oppføring er åpnet med en ekspander og viser mindre viktig informasjon.
      </title>
      <Arrowhead id="ti-pil-passer-liste" />
      <rect className="ti__frame" x={SX} y={top} width={SW} height={bottom - top} rx="16" />
      {/* Søk og filter */}
      <rect className="ti__field" x={x} y={top + 20} width={w} height={36} rx="6" />
      <T x={x + 12} y={top + 43} cls="ti__key">Søk i sakene</T>
      {["Alle", "Åpne", "Ferdige"].map((c, i) => (
        <g key={c}>
          <rect className={i === 0 ? "ti__chip ti__chip--on" : "ti__chip"} x={x + i * 76} y={top + 66} width={68} height={28} rx="14" />
          <T x={x + i * 76 + 34} y={top + 85} anchor="middle" cls={i === 0 ? "ti__chip-text--on" : "ti__cell"}>{c}</T>
        </g>
      ))}
      {items.map(([title, meta], i) => (
        <g key={title}>
          <line className="ti__rule" x1={x} x2={x + w} y1={itemY(i)} y2={itemY(i)} />
          <T x={x} y={itemY(i) + 26} cls="ti__title">{title}</T>
          <T x={x} y={itemY(i) + 48} cls="ti__key">{meta}</T>
          <T x={x + w - 4} y={itemY(i) + 26} cls="ti__key" anchor="end">{i === open ? "▴" : "▾"}</T>
        </g>
      ))}
      <rect className="ti__detail" x={x} y={itemY(open) + itemH - 4} width={w} height={detailH} />
      <T x={x + 12} y={itemY(open) + itemH + 18} cls="ti__key">Saksnummer</T>
      <T x={x + 120} y={itemY(open) + itemH + 18}>2026/1182</T>
      <T x={x + 12} y={itemY(open) + itemH + 40} cls="ti__key">Behandler</T>
      <T x={x + 120} y={itemY(open) + itemH + 40}>Team Nord</T>

      <Arrow marker="ti-pil-passer-liste" bend={0} from={[200, top + 57]} to={[x - 6, top + 57]} />
      {L(194, top + 62, "Søk og filter", "end")}

      <Arrow marker="ti-pil-passer-liste" bend={0} from={[200, itemY(0) + 21]} to={[x - 6, itemY(0) + 21]} />
      {L(194, itemY(0) + 26, "Tydelig tittel", "end")}

      <Arrow marker="ti-pil-passer-liste" from={[SX + SW + 40, itemY(1) + 10]} to={[x + w - 30, itemY(0) + 44]} />
      {L(SX + SW + 46, itemY(1) + 5, "Få andre opplysninger,")}
      {L(SX + SW + 46, itemY(1) + 25, "i dempet tekst")}

      <Arrow marker="ti-pil-passer-liste" bend={0} from={[SX + SW + 40, itemY(open) + itemH + 24]} to={[x + w + 6, itemY(open) + itemH + 24]} />
      {L(SX + SW + 46, itemY(open) + itemH + 19, "Ekspander for mindre")}
      {L(SX + SW + 46, itemY(open) + itemH + 39, "viktig informasjon")}
    </svg>
  );
}

/** Kort på liten skjerm: tydelig hierarki, status og handlinger på samme sted i alle kort */
export function CardIllustration() {
  const top = 20;
  const x = SX + 16;
  const w = SW - 32;
  const cardH = 236;
  const cards = [
    ["Reise til Bergen", "Godkjent", "12. nov.", "4 250 kr"],
    ["Kurs i universell utforming", "Til behandling", "3. des.", "6 900 kr"],
  ];
  const cardY = (i) => top + 16 + i * (cardH + 16);
  const bottom = cardY(cards.length) + 4;
  const statusW = (status) => status.length * 8 + 20;
  const y0 = cardY(0);
  return (
    <svg className="ti" viewBox={`0 0 860 ${bottom + 20}`} role="img" aria-labelledby="ti-passer-kort">
      <title id="ti-passer-kort">
        Kort på liten skjerm. Hvert kort har tittelen først og størst, status på samme sted øverst til høyre, bare de
        opplysningene brukeren trenger, en lenke til detaljene og handlingene samlet nederst.
      </title>
      <Arrowhead id="ti-pil-passer-kort" />
      <rect className="ti__frame" x={SX} y={top} width={SW} height={bottom - top} rx="16" />
      {cards.map(([title, status, date, sum], i) => {
        const y = cardY(i);
        return (
          <g key={title}>
            <rect className="ti__card" x={x} y={y} width={w} height={cardH} rx="10" />
            <rect className="ti__status" x={x + w - 16 - statusW(status)} y={y + 16} width={statusW(status)} height={24} rx="4" />
            <T x={x + w - 16 - statusW(status) + 10} y={y + 33} cls="ti__status-text">{status}</T>
            <T x={x + 16} y={y + 68} cls="ti__title">{title}</T>
            <T x={x + 16} y={y + 108} cls="ti__key">Dato</T>
            <T x={x + 110} y={y + 108}>{date}</T>
            <T x={x + 16} y={y + 132} cls="ti__key">Beløp</T>
            <T x={x + 110} y={y + 132}>{sum}</T>
            <T x={x + 16} y={y + 172} cls="ti__link">Se alle detaljer</T>
            <rect className="ti__button" x={x + 16} y={y + 194} width={84} height={26} rx="6" />
            <T x={x + 58} y={y + 212} anchor="middle" cls="ti__button-text">Rediger</T>
            <rect className="ti__button" x={x + 108} y={y + 194} width={68} height={26} rx="6" />
            <T x={x + 142} y={y + 212} anchor="middle" cls="ti__button-text">Slett</T>
          </g>
        );
      })}

      {/* Venstre side: det første kortet forklart ovenfra og ned */}
      <Arrow marker="ti-pil-passer-kort" bend={0} from={[200, y0 + 63]} to={[x - 6, y0 + 63]} />
      {L(194, y0 + 58, "Tittelen først:", "end")}
      {L(194, y0 + 78, "tydelig hierarki", "end")}

      <Arrow marker="ti-pil-passer-kort" bend={0} from={[200, y0 + 120]} to={[x - 6, y0 + 120]} />
      {L(194, y0 + 115, "Bare det brukeren", "end")}
      {L(194, y0 + 135, "trenger", "end")}

      <Arrow marker="ti-pil-passer-kort" bend={0} from={[200, y0 + 167]} to={[x - 6, y0 + 167]} />
      {L(194, y0 + 162, "Lenke til detaljene", "end")}
      {L(194, y0 + 182, "i stedet for alt innhold", "end")}

      <Arrow marker="ti-pil-passer-kort" bend={0} from={[200, y0 + 214]} to={[x - 6, y0 + 207]} />
      {L(194, y0 + 214, "Handlingene samlet", "end")}
      {L(194, y0 + 234, "nederst", "end")}

      {/* Høyre side: status står på samme sted i alle kortene */}
      {cards.map((_, i) => (
        <Arrow key={i} marker="ti-pil-passer-kort" bend={i === 0 ? 20 : -20} from={[SX + SW + 40, cardY(1) - 8]} to={[x + w - 10, cardY(i) + 42]} />
      ))}
      {L(SX + SW + 46, cardY(1) - 13, "Status på samme sted")}
      {L(SX + SW + 46, cardY(1) + 7, "i alle kortene")}
    </svg>
  );
}
