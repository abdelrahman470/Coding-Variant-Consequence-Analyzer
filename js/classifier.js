// تصنيف أثر الطفرة بمقارنة البروتين الأصلي بالبروتين المتغيّر.

// أول موضع (يبدأ من 0) يختلف فيه البروتينان
function findFirstDifference(proteinA, proteinB) {
  var index = 0;

  while (index < proteinA.length && index < proteinB.length && proteinA.charAt(index) === proteinB.charAt(index)) {
    index++;
  }
  return index;
}

// اسم الحمض الأميني بثلاثة حروف (أو علامة ؟ لو غير موجود)
function aminoName(letter) {
  if (letter === "") {
    return "?";
  }
  return THREE_LETTER[letter];
}

// يرجع: name (اسم التصنيف)، level (للّون)، hgvs، diffIndex
function classifyVariant(refProtein, altProtein, variantType, lengthChange) {

  // 1) لا فرق في البروتين
  if (refProtein === altProtein) {
    return { name: "Synonymous (Silent)", level: "silent", hgvs: "p.(=)", diffIndex: -1 };
  }

  var diffIndex = findFirstDifference(refProtein, altProtein);
  var position = diffIndex + 1; // رقم الحمض الأميني (1-based)
  var refAmino = refProtein.charAt(diffIndex);
  var altAmino = altProtein.charAt(diffIndex);

  // 2) فقدان كودون البداية
  if (diffIndex === 0 && altAmino !== "M") {
    return { name: "Start-loss", level: "harmful", hgvs: "p.Met1?", diffIndex: diffIndex };
  }

  // 3) الاستبدال
  if (variantType === "SUB") {
    if (altAmino === "*") {
      return { name: "Nonsense", level: "harmful",
               hgvs: "p." + aminoName(refAmino) + position + "Ter", diffIndex: diffIndex };
    }
    if (refAmino === "*") {
      return { name: "Stop-loss (extension)", level: "harmful",
               hgvs: "p.Ter" + position + aminoName(altAmino) + "ext*?", diffIndex: diffIndex };
    }
    return { name: "Missense", level: "",
             hgvs: "p." + aminoName(refAmino) + position + aminoName(altAmino), diffIndex: diffIndex };
  }

  // 4) الإدخال والحذف: إن لم يكن التغير من مضاعفات 3 فهو frameshift
  if (lengthChange % 3 !== 0) {
    var stopIndex = altProtein.indexOf("*", diffIndex);
    var tail = "fs*?";
    if (stopIndex !== -1) {
      tail = "fs*" + (stopIndex - diffIndex + 1);
    }
    return { name: "Frameshift (fs)", level: "harmful",
             hgvs: "p." + aminoName(refAmino) + position + aminoName(altAmino) + tail, diffIndex: diffIndex };
  }

  // 5) إدخال/حذف داخل الإطار (in-frame)
  var name = "In-frame deletion";
  var suffix = "del";
  if (lengthChange > 0) {
    name = "In-frame insertion";
    suffix = "ins";
  }

  var level = "";
  var endsEarly = altProtein.charAt(altProtein.length - 1) === "*" && altProtein.length < refProtein.length;
  if (altAmino === "*" && endsEarly) {
    name = name + " (introduces premature stop)";
    level = "harmful";
  }

  return { name: name, level: level, hgvs: "p." + aminoName(refAmino) + position + suffix, diffIndex: diffIndex };
}
