import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Excel to PDF</div>\n<h1 class=\"page\">Excel to PDF</h1>\n<p class=\"lede\">Turn your spreadsheet&#x27;s first sheet into a clean PDF.</p>\n<div class=\"toolbox\">\n<label for=\"ep-file\">Choose an Excel file (.xlsx or .xls)</label>\n<input type=\"file\" id=\"ep-file\" accept=\".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel\">\n<p>Only the first sheet is converted.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Convert Excel to PDF</summary>\n<p>Choose an Excel file and press Convert to PDF. GetToolsKaro reads the spreadsheet on your own device and draws the first sheet as a table in a document — the first row as a heading row, then one row per spreadsheet row, flowing onto extra pages when the sheet is long. The PDF downloads instantly. Nothing is uploaded. Only the first sheet is converted, and formulas are shown as their calculated values. Charts and images are not carried over.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How do I convert Excel to PDF?</h3><p>Choose an .xlsx or .xls file and press Convert to PDF. The first sheet is drawn as a table in a document that downloads instantly.</p></div>\n<div class=\"faq\"><h3>Which sheet is converted?</h3><p>Only the first sheet of the workbook. If you need another sheet, move it to the front in Excel first and try again.</p></div>\n<div class=\"faq\"><h3>Is my file uploaded anywhere?</h3><p>No. The conversion runs entirely in your browser. Your spreadsheet never leaves your device.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-excel/\">PDF to Excel</a><a href=\"/tools/word-to-pdf/\">Word to PDF</a><a href=\"/tools/pdf-to-powerpoint/\">PDF to PowerPoint</a><a href=\"/tools/files-to-zip/\">Files to ZIP</a><a href=\"/blog/how-to-convert-excel-to-pdf/\">How to Convert Excel to PDF (Guide)</a></div>\n</section>\n<h2>Why Use This Convert Excel to PDF Online Free</h2><p>This convert excel to pdf works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 114 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src": "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"}, {"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Excel to PDF Free — Spreadsheet Converter | GetToolsKaro</title>
        <meta name="description" content={"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/excel-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Excel to PDF Free — Spreadsheet Converter | GetToolsKaro"} />
        <meta property="og:description" content={"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/excel-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=excel-to-pdf"} />
        <meta property="og:image:alt" content={"Convert Excel to PDF Free Online — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Excel to PDF Free — Spreadsheet Converter | GetToolsKaro"} />
        <meta name="twitter:description" content={"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=excel-to-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2027-01-02\", \"name\": \"Excel to PDF\", \"url\": \"https://gettoolskaro.com/tools/excel-to-pdf/\", \"description\": \"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I convert Excel to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose an .xlsx or .xls file and press Convert to PDF. The first sheet is drawn as a table in a PDF that downloads instantly.\"}}, {\"@type\": \"Question\", \"name\": \"Which sheet is converted?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only the first sheet of the workbook. If you need another sheet, move it to the front in Excel first and try again.\"}}, {\"@type\": \"Question\", \"name\": \"Is my file uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion runs entirely in your browser. Your spreadsheet never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Excel to PDF\", \"item\": \"https://gettoolskaro.com/tools/excel-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
