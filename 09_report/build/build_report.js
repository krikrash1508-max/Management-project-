// Собирает рапорт Forkcast: 09_report/report.md + references.md -> .docx
// Запуск: node build_report.js  (из папки 09_report/build)
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  AlignmentType, WidthType, BorderStyle, ShadingType, Footer, PageNumber,
  LevelFormat, PageBreak, HeadingLevel, VerticalAlign, PageOrientation,
} = require("docx");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "Łuć_Miłachowski_Kogay_Oles_Forkcast.docx"); // промежуточный файл; сдаём .doc и .pdf
const FONT = "Times New Roman";
const PAGE_W = 11906, MARGIN = 1418;            // A4, поля 2,5 см
const TEXT_W = PAGE_W - 2 * MARGIN;
const PAGE_H = 16838, MARGIN_L = 1134, TEXT_W_L = PAGE_H - 2 * MARGIN_L;  // альбомная страница для PESTEL, поля 2 см
const LINE_15 = 360;                              // межстрочный 1,5

// ---------- inline: **bold**, *italic* ----------
function runs(text, opts = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...opts }));
    const t = m[0];
    if (t.startsWith("**")) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...opts }));
    else out.push(new TextRun({ text: t.slice(1, -1), italics: true, ...opts }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...opts }));
  return out;
}

const body = (text, extra = {}) => new Paragraph({
  children: runs(text), alignment: AlignmentType.JUSTIFIED,
  spacing: { line: LINE_15, before: 0, after: 120 }, ...extra,
});

// ---------- tables ----------
const border = { style: BorderStyle.SINGLE, size: 4, color: "7F7F7F" };
const borders = { top: border, bottom: border, left: border, right: border };

function splitRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
}

function makeTable(lines, small) {
  const rows = lines.filter(l => !/^\|\s*-/.test(l)).map(splitRow);
  const n = rows[0].length;
  // ширины колонок по длине текста
  const len = Array(n).fill(0);
  rows.forEach(r => r.forEach((c, i) => { len[i] = Math.max(len[i], Math.min(c.replace(/\*/g, "").length, 140)); }));
  const avg = Array(n).fill(0);
  rows.forEach(r => r.forEach((c, i) => { avg[i] += c.replace(/\*/g, "").length / rows.length; }));
  let w = avg.map((a, i) => Math.max(a * 0.7 + len[i] * 0.3, 6));
  const sum = w.reduce((a, b) => a + b, 0);
  // минимальная ширина: самое длинное слово колонки не должно переноситься
  const charW = 125;
  const minW = Array(n).fill(0);
  rows.forEach(r => r.forEach((c, i) => {
    const longest = Math.max(...c.replace(/\*/g, "").split(/\s+/).map(x => x.length));
    minW[i] = Math.max(minW[i], longest * charW + 200);
  }));
  let widths = w.map((x, i) => Math.max(Math.round((x / sum) * TEXT_W), minW[i], 700));
  const over = widths.reduce((a, b) => a + b, 0) - TEXT_W;
  if (over > 0) { const big = widths.indexOf(Math.max(...widths)); widths[big] -= over; }
  const diff = TEXT_W - widths.reduce((a, b) => a + b, 0);
  widths[widths.indexOf(Math.max(...widths))] += diff;
  const size = 24;                                 // 12 pt, как требует задание
  return new Table({
    width: { size: TEXT_W, type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map((r, ri) => new TableRow({
      tableHeader: ri === 0,
      cantSplit: true,
      children: r.map((c, ci) => new TableCell({
        borders, width: { size: widths[ci], type: WidthType.DXA },
        margins: { top: 20, bottom: 20, left: 80, right: 80 },
        verticalAlign: VerticalAlign.TOP,
        shading: ri === 0 ? { fill: "DCE3EE", type: ShadingType.CLEAR, color: "auto" } : undefined,
        children: [new Paragraph({
          spacing: { line: LINE_15, before: 0, after: 0 },
          children: runs(c, { size, ...(ri === 0 ? { bold: true } : {}) }),
        })],
      })),
    })),
  });
}

// Таблица PESTEL в стиле Excel-шаблона урока (PC_MAN_6): тёмно-синяя шапка с белым текстом,
// первая колонка «Group of factor» объединяется по группам, числа по центру.
function makePestelTable(lines, width) {
  const rows = lines.filter(l => !/^\|\s*-/.test(l)).map(splitRow);
  const n = rows[0].length;
  const full = n === 9;
  // ширины в DXA: «Technological», «Relevance», «Probability» не должны переноситься
  const rel = full ? [1740, 3940, 2100, 960, 1200, 1060, 1170, 1250, 1150] : [5.2, 3.8, 0.9];
  const tot = rel.reduce((a, b) => a + b, 0);
  const widths = rel.map(r => Math.round(r / tot * width));
  widths[1] += width - widths.reduce((a, b) => a + b, 0);
  const numCol = ci => (full ? ci >= 6 : ci === n - 1);
  const size = 24;
  const tableRows = [];
  rows.forEach((r, ri) => {
    const cells = [];
    r.forEach((c, ci) => {
      if (full && ci === 0 && ri > 0) {
        // группа «объединена» визуально: название только в первой строке, без внутренних границ,
        // чтобы таблица могла переходить на следующую страницу между любыми строками
        const first = !!c, last = ri + 1 >= rows.length || !!rows[ri + 1][0];
        const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
        cells.push(new TableCell({ width: { size: widths[0], type: WidthType.DXA },
          borders: { left: border, right: border, top: first ? border : none, bottom: last ? border : none },
          margins: { top: 0, bottom: 0, left: 50, right: 50 }, verticalAlign: VerticalAlign.TOP,
          shading: { fill: "D9D9D9", type: ShadingType.CLEAR, color: "auto" },
          children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { line: LINE_15, before: 0, after: 0 },
            children: [new TextRun({ text: c, bold: true, italics: true, size })] })] }));
        return;
      }
      const head = ri === 0;
      cells.push(new TableCell({
        borders, width: { size: widths[ci], type: WidthType.DXA },
        margins: { top: 0, bottom: 0, left: 50, right: 50 },
        verticalAlign: head ? VerticalAlign.CENTER : VerticalAlign.TOP,
        shading: head ? { fill: "1F3864", type: ShadingType.CLEAR, color: "auto" }
                      : { fill: "F2F2F2", type: ShadingType.CLEAR, color: "auto" },
        children: [new Paragraph({
          alignment: head || numCol(ci) || (full && ci >= 3) ? AlignmentType.CENTER : AlignmentType.LEFT,
          spacing: { line: LINE_15, before: 0, after: 0 },
          children: runs(c, { size, ...(head ? { bold: true, color: "FFFFFF" } : {}) }),
        })],
      }));
    });
    tableRows.push(new TableRow({ tableHeader: ri === 0, cantSplit: true, children: cells }));
  });
  return new Table({ width: { size: width, type: WidthType.DXA }, columnWidths: widths, rows: tableRows });
}

// ---------- title page ----------
function titlePage() {
  const c = (text, o = {}) => new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: o.after ?? 160 },
    children: [new TextRun({ text, bold: o.bold ?? true, size: o.size ?? 28, italics: o.italics })],
  });
  const team = [
    ["Barbara Łuć", "57349"], ["Aleksander Miłachowski", "57315"],
    ["Kristina Kogay", "57301"], ["Krzysztof Oles", "57181"],
  ];
  const logo = fs.readFileSync(path.join(__dirname, "ku_logo.png"));
  const out = [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
      children: [new ImageRun({ type: "png", data: logo, transformation: { width: 330, height: 110 } })] }),
    c("KOZMINSKI UNIVERSITY", { size: 32 }),
    c("Management (practical classes)", { size: 28, after: 400 }),
    c("Group report of the project “Forkcast”", { size: 30 }),
    c("Forkcast — AI demand forecasting against food waste", { size: 26, bold: false, italics: true, after: 400 }),
  ];
  team.forEach(([n, id]) => out.push(c(`${n}, ${id}`, { size: 24, bold: false, after: 60 })));
  out.push(
    c("", { after: 200 }),
    c("Submission Date – 20-01-2027", { size: 24, bold: false, after: 60 }),
    c("Academic Year 2026/2027", { size: 24, bold: false, after: 60 }),
    c("Semester: Winter", { size: 24, bold: false, after: 360 }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 300 },
      children: [new TextRun({ text: "We hereby certify that this paper is the result of our own work and that all sources we used have been reported.", italics: true, size: 22 })] }),
  );
  team.forEach(([n]) => out.push(new Paragraph({
    alignment: AlignmentType.RIGHT, spacing: { before: 200, after: 0 },
    children: [new TextRun({ text: "……………………………………………", size: 22 })] }),
    new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 },
      children: [new TextRun({ text: `Signature — ${n}`, size: 20 })] })));
  out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 400 },
    children: [new TextRun({ text: "Kozminski University 2027", bold: true, size: 24 })] }));
  out.push(new Paragraph({ children: [new PageBreak()] }));
  return out;
}

// ---------- references ----------
function refSortKey(r) {
  const k = r.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");
  return k.replace("(n.d.", "(0000"); // APA: n.d. перед датированными
}
function references() {
  const refs = fs.readFileSync(path.join(ROOT, "references.md"), "utf8").split("\n").filter(Boolean)
    .sort((a, b) => refSortKey(a).localeCompare(refSortKey(b)));
  return refs.map(r => new Paragraph({
    children: runs(r), alignment: AlignmentType.LEFT,
    indent: { left: 567, hanging: 567 }, spacing: { line: LINE_15, after: 0 },
  }));
}

// ---------- parse markdown ----------
function parse() {
  let md = fs.readFileSync(path.join(ROOT, "report.md"), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const lines = md.split("\n");
  const out = [];
  let i = 0, small = false, breakNext = false, pestel = false, landscape = false;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.trim() === "[[PAGEBREAK]]") { breakNext = true; i++; continue; }
    if (l.trim() === "[[SMALL]]") { small = true; i++; continue; }
    if (l.trim() === "[[PESTEL]]") { pestel = true; i++; continue; }
    if (l.trim() === "[[LANDSCAPE]]") { out.push("LANDSCAPE"); landscape = true; i++; continue; }
    if (l.trim() === "[[PORTER]]") {
      const img = fs.readFileSync(path.join(__dirname, "porter.png"));
      const wPx = 420, hPx = Math.round(420 * 486 / 760);
      out.push(new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60 },
        children: [new ImageRun({ type: "png", data: img, transformation: { width: wPx, height: hPx } })] }));
      out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 160 },
        children: [new TextRun({ text: "Figure 1. Porter's five forces in Forkcast's industry", italics: true, size: 20 })] }));
      i++; continue;
    }
    if (l.trim() === "[[REFERENCES]]") { out.push(...references()); i++; continue; }
    if (l.trim() === "[[ORGCHART]]") {
      const img = fs.readFileSync(path.join(__dirname, "orgchart.png"));
      const wPx = 600, hPx = Math.round(600 * 914 / 2040);
      out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 60 },
        children: [new ImageRun({ type: "png", data: img, transformation: { width: wPx, height: hPx } })] }));
      out.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 160 },
        children: [new TextRun({ text: "Figure 2. Organisational chart of Forkcast in year 1", italics: true, size: 20 })] }));
      i++; continue;
    }
    let m;
    if ((m = l.match(/^(#{1,3}) (.*)$/))) {
      const lvl = m[1].length;
      const h = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3][lvl - 1];
      out.push(new Paragraph({ heading: h, children: runs(m[2]), pageBreakBefore: breakNext }));
      breakNext = false;
      i++; continue;
    }
    if (l.startsWith("|")) {
      const block = [];
      while (i < lines.length && lines[i].startsWith("|")) block.push(lines[i++]);
      out.push(pestel ? makePestelTable(block, landscape ? TEXT_W_L : TEXT_W) : makeTable(block, small));
      out.push(new Paragraph({ spacing: { after: 80 }, children: [] }));
      small = false; pestel = false; continue;
    }
    if (/^- /.test(l)) {
      while (i < lines.length && /^- /.test(lines[i])) {
        out.push(new Paragraph({ numbering: { reference: "bullets", level: 0 }, alignment: AlignmentType.JUSTIFIED,
          spacing: { line: LINE_15, after: 60 }, children: runs(lines[i].slice(2)) }));
        i++;
      }
      continue;
    }
    if (/^\d+\. /.test(l)) {
      const ref = "num" + i;
      numRefs.push(ref);
      // номер — обычным текстом с висячим отступом: автонумерация Word в .doc сбивается (1, 1, 2, 3…)
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        const num = lines[i].match(/^(\d+)\. /)[1];
        out.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, indent: { left: 567, hanging: 340 },
          tabStops: [{ type: "left", position: 567 }],
          spacing: { line: LINE_15, after: 60 }, children: [new TextRun(num + ".\t"), ...runs(lines[i].replace(/^\d+\. /, ""))] }));
        i++;
      }
      continue;
    }
    // paragraph: join following non-empty plain lines with line break
    const para = [l];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. |\[\[)/.test(lines[i])) para.push(lines[i++]);
    if (para.length === 1) out.push(body(para[0]));
    else para.forEach((p, k) => out.push(body(p, { spacing: { line: LINE_15, after: k === para.length - 1 ? 120 : 0 } })));
  }
  return out;
}

const numRefs = [];
const content = parse();
const cut = content.indexOf("LANDSCAPE");
const portrait = cut < 0 ? content : content.slice(0, cut);
const landscapePart = cut < 0 ? [] : content.slice(cut + 1);
// пустой абзац после последней таблицы не должен уходить на отдельную страницу
if (landscapePart.length) landscapePart[landscapePart.length - 1] = new Paragraph({ spacing: { before: 0, after: 0, line: 20 }, children: [new TextRun({ text: "", size: 2 })] });
const pageFooter = () => new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
  children: [new TextRun({ children: [PageNumber.CURRENT], size: 22 })] })] });
const numbering = {
  config: [
    { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] },
    ...numRefs.map(r => ({ reference: r, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 567, hanging: 340 } } } }] })),
  ],
};

const doc = new Document({
  creator: "Forkcast team",
  title: "Group report of the project Forkcast",
  styles: {
    default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 28, bold: true },
        paragraph: { alignment: AlignmentType.CENTER, spacing: { before: 360, after: 160 }, keepNext: true, keepLines: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 24, bold: true },
        paragraph: { spacing: { before: 200, after: 100 }, keepNext: true, keepLines: true, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 24, bold: true, italics: true },
        paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, keepLines: true, outlineLevel: 2 } },
    ],
  },
  numbering,
  sections: [
    { properties: { titlePage: true, page: { size: { width: PAGE_W, height: PAGE_H },
        margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
      footers: { default: pageFooter(), first: new Footer({ children: [new Paragraph({ children: [] })] }) },
      children: [...titlePage(), ...portrait] },
    ...(landscapePart.length ? [{ properties: { page: { size: { width: PAGE_W, height: PAGE_H, orientation: PageOrientation.LANDSCAPE },
        margin: { top: MARGIN_L, bottom: MARGIN_L, left: MARGIN_L, right: MARGIN_L } } },
      footers: { default: pageFooter() }, children: landscapePart }] : []),
  ],
});

Packer.toBuffer(doc).then(buf => { fs.writeFileSync(OUT, buf); console.log("written", OUT); });
