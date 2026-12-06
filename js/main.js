// الربط بين الصفحة والمنطق: قراءة المدخلات، استدعاء الدوال، عرض النتائج.

var EXAMPLE_SEQUENCE = "ATGGCCATTGTAATGGGCCGCTGAAAGGGTGCCCGATAG";

var EXAMPLE_BATCH = [
  "id,type,pos,ref,alt",
  "v1,SUB,6,C,T",
  "v2,SUB,4,G,A",
  "v3,SUB,10,GT,TA",
  "v4,INS,3,-,G",
  "v5,DEL,7,ATT,-",
  "v6,DEL,10,G,-",
  "v7,INS,6,-,TTT"
].join("\n");

var lastBatchRows = [];

// عناصر الصفحة
var sequenceInput = document.getElementById("sequenceInput");
var sequenceInfo = document.getElementById("sequenceInfo");
var typeInput = document.getElementById("typeInput");
var positionInput = document.getElementById("positionInput");
var refInput = document.getElementById("refInput");
var altInput = document.getElementById("altInput");
var singleResult = document.getElementById("singleResult");
var batchInput = document.getElementById("batchInput");
var batchResult = document.getElementById("batchResult");

// تحويل القيم المكتوبة إلى كائن variant نظيف
function makeVariant(type, position, ref, alt) {
  return {
    type: String(type).trim().toUpperCase(),
    position: parseInt(position, 10),
    ref: String(ref).trim().toUpperCase(),
    alt: String(alt).trim().toUpperCase()
  };
}

// يعرض معلومات سريعة تحت مربع التسلسل
function updateSequenceInfo() {
  try {
    var sequence = validateSequence(sequenceInput.value);
    sequenceInfo.textContent = "✓ " + sequence.length + " nt | " + (sequence.length / 3) + " codons | " + translateDna(sequence);
  } catch (error) {
    sequenceInfo.textContent = "✗ " + error.message;
  }
}

function runSingleAnalysis() {
  try {
    var sequence = validateSequence(sequenceInput.value);
    var variant = makeVariant(typeInput.value, positionInput.value, refInput.value, altInput.value);
    var result = analyzeVariant(sequence, variant);
    singleResult.innerHTML = buildResultHtml(result);
  } catch (error) {
    singleResult.innerHTML = buildErrorHtml(error.message);
  }
}

// يحوّل نص CSV/TSV إلى مصفوفة أسطر (كل سطر مصفوفة خلايا)، ويتجاهل سطر العناوين
function parseBatchText(text) {
  var lines = text.split("\n");
  var rows = [];

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (line === "") {
      continue;
    }

    var cells = line.split(/\t|,/);
    for (var j = 0; j < cells.length; j++) {
      cells[j] = cells[j].trim();
    }

    if (cells[0].toLowerCase() === "id") {
      continue; // سطر العناوين
    }
    rows.push(cells);
  }

  return rows;
}

function runBatchAnalysis() {
  var sequence;
  try {
    sequence = validateSequence(sequenceInput.value);
  } catch (error) {
    batchResult.innerHTML = buildErrorHtml(error.message);
    return;
  }

  var parsedRows = parseBatchText(batchInput.value);
  lastBatchRows = [];

  for (var i = 0; i < parsedRows.length; i++) {
    var cells = parsedRows[i];
    var variant = makeVariant(cells[1] || "", cells[2] || "", cells[3] || "", cells[4] || "");

    var row = { id: cells[0], type: variant.type, position: cells[2], ref: variant.ref, alt: variant.alt,
                consequence: "", protein: "", length: "" };

    try {
      var result = analyzeVariant(sequence, variant);
      row.consequence = result.className;
      row.protein = result.hgvs;
      row.length = getProteinLength(result.refProtein) + " → " + getProteinLength(result.altProtein);
    } catch (error) {
      row.consequence = "ERROR";
      row.protein = error.message;
    }

    lastBatchRows.push(row);
  }

  batchResult.innerHTML = buildBatchTableHtml(lastBatchRows);
}

function downloadCsv() {
  if (lastBatchRows.length === 0) {
    return;
  }

  var link = document.createElement("a");
  link.href = "data:text/csv;charset=utf-8," + encodeURIComponent(buildCsvText(lastBatchRows));
  link.download = "variant_report.csv";
  link.click();
}

// ربط الأزرار بالدوال
document.getElementById("analyzeButton").addEventListener("click", runSingleAnalysis);
document.getElementById("batchButton").addEventListener("click", runBatchAnalysis);
document.getElementById("downloadButton").addEventListener("click", downloadCsv);
sequenceInput.addEventListener("input", updateSequenceInfo);

document.getElementById("exampleButton").addEventListener("click", function () {
  sequenceInput.value = EXAMPLE_SEQUENCE;
  updateSequenceInfo();
});

// الحالة الأولية
sequenceInput.value = EXAMPLE_SEQUENCE;
batchInput.value = EXAMPLE_BATCH;
updateSequenceInfo();
