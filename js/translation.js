// ترجمة DNA إلى بروتين. الترجمة تتوقف عند أول كودون إيقاف (ويُضاف * في النهاية).

function translateDna(dna) {
  var protein = "";

  for (var i = 0; i + 3 <= dna.length; i += 3) {
    var codon = dna.substring(i, i + 3);
    var aminoAcid = CODON_TABLE[codon];
    protein = protein + aminoAcid;

    if (aminoAcid === "*") {
      break;
    }
  }

  return protein;
}

// تحويل البروتين من حروف مفردة إلى صيغة ثلاثية: MAIV* -> Met-Ala-Ile-Val-Ter
function toThreeLetterFormat(protein) {
  var names = [];

  for (var i = 0; i < protein.length; i++) {
    names.push(THREE_LETTER[protein.charAt(i)]);
  }

  return names.join("-");
}

// عدد الأحماض الأمينية (بدون علامة الإيقاف)
function getProteinLength(protein) {
  if (protein.charAt(protein.length - 1) === "*") {
    return protein.length - 1;
  }
  return protein.length;
}
