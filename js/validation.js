// التحقق من صحة التسلسل. عند وجود مشكلة نرمي خطأ برسالة مفهومة.

// يشيل المسافات والأسطر الجديدة ويحوّل الحروف لكبيرة
function cleanSequence(rawText) {
  return rawText.replace(/\s/g, "").toUpperCase();
}

// هل النص كله من الحروف A, T, C, G فقط؟ (يرجع الحرف الغلط أو "" لو كله سليم)
function findInvalidBase(text) {
  var allowed = "ATCG";

  for (var i = 0; i < text.length; i++) {
    if (allowed.indexOf(text.charAt(i)) === -1) {
      return text.charAt(i);
    }
  }
  return "";
}

function validateSequence(rawText) {
  var sequence = cleanSequence(rawText);

  if (sequence.length === 0) {
    throw new Error("التسلسل فارغ.");
  }

  var badBase = findInvalidBase(sequence);
  if (badBase !== "") {
    throw new Error("حرف غير صالح في التسلسل: " + badBase + " (المسموح A,T,C,G فقط).");
  }

  if (sequence.substring(0, 3) !== "ATG") {
    throw new Error("التسلسل لا يبدأ بكودون البداية ATG.");
  }

  if (sequence.length % 3 !== 0) {
    throw new Error("الطول (" + sequence.length + ") لا يقبل القسمة على 3.");
  }

  return sequence;
}
