// بناء النتائج كنصوص HTML + ملف CSV. لا يوجد تفاعل مع المستخدم هنا.

function escapeHtml(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildErrorHtml(message) {
  return '<div class="error">' + escapeHtml(message) + "</div>";
}

// يظلل الجزء المتغيّر في البروتين.
// في frameshift نظلل كل شيء بعد أول اختلاف، وغير ذلك نظلل المنطقة المختلفة فقط.
function highlightProtein(protein, otherProtein, diffIndex, isFrameshift) {
  if (diffIndex < 0) {
    return protein;
  }

  var start = diffIndex;
  var end = protein.length;

  if (!isFrameshift) {
    var otherEnd = otherProtein.length;
    while (end > start && otherEnd > start && protein.charAt(end - 1) === otherProtein.charAt(otherEnd - 1)) {
      end--;
      otherEnd--;
    }
  }

  var before = protein.substring(0, start);
  var changed = protein.substring(start, end);
  var after = protein.substring(end);

  return before + "<mark>" + changed + "</mark>" + after;
}

function buildResultHtml(result) {
  var isFrameshift = result.className.indexOf("Frameshift") === 0;

  var refHtml = highlightProtein(result.refProtein, result.altProtein, result.diffIndex, isFrameshift);
  var altHtml = highlightProtein(result.altProtein, result.refProtein, result.diffIndex, isFrameshift);

  var sign = "";
  if (result.lengthChange > 0) {
    sign = "+";
  }

  var warning = "";
  if (result.altProtein.charAt(result.altProtein.length - 1) !== "*") {
    warning = " | تحذير: لا يوجد كودون إيقاف في التسلسل المتغيّر";
  }

  var html = "";
  html += '<p><span class="badge ' + result.level + '">' + result.className + "</span> ";
  html += '<span class="code">' + result.hgvs + "</span></p>";
  html += '<div class="protein-row"><b>Ref AA</b><span class="code">' + refHtml + "</span></div>";
  html += '<div class="protein-row"><b>Alt AA</b><span class="code">' + altHtml + "</span></div>";
  html += '<p class="subtitle">طول البروتين: ' + getProteinLength(result.refProtein) + " ← " + getProteinLength(result.altProtein) + " aa";
  html += " | تغيّر الطول في DNA: " + sign + result.lengthChange + " nt" + warning + "</p>";
  html += "<details><summary>الصيغة ثلاثية الحروف</summary>";
  html += '<div class="code">' + toThreeLetterFormat(result.refProtein) + "\n" + toThreeLetterFormat(result.altProtein) + "</div></details>";

  return html;
}

// الأعمدة المستخدمة في الجدول وملف CSV
var BATCH_COLUMNS = ["id", "type", "position", "ref", "alt", "consequence", "protein", "length"];

function buildBatchTableHtml(rows) {
  var html = "<table><tr>";

  for (var c = 0; c < BATCH_COLUMNS.length; c++) {
    html += "<th>" + BATCH_COLUMNS[c] + "</th>";
  }
  html += "</tr>";

  for (var r = 0; r < rows.length; r++) {
    html += "<tr>";
    for (var c2 = 0; c2 < BATCH_COLUMNS.length; c2++) {
      html += "<td>" + escapeHtml(rows[r][BATCH_COLUMNS[c2]]) + "</td>";
    }
    html += "</tr>";
  }

  return html + "</table>";
}

function buildCsvText(rows) {
  var lines = [BATCH_COLUMNS.join(",")];

  for (var r = 0; r < rows.length; r++) {
    var cells = [];
    for (var c = 0; c < BATCH_COLUMNS.length; c++) {
      var value = String(rows[r][BATCH_COLUMNS[c]]);
      value = value.split('"').join('""'); // علامة " داخل الخلية تُكتب ""
      cells.push('"' + value + '"');
    }
    lines.push(cells.join(","));
  }

  return lines.join("\n");
}
