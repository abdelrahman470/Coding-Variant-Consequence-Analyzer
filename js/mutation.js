// تطبيق الطفرة على نسخة من التسلسل (التسلسل الأصلي لا يتغير أبدًا).
// الترقيم 1-based: أول نيوكليوتيد هو الموضع 1.
//
// كل دالة ترجع كائن فيه:
//   mutatedSequence: التسلسل بعد الطفرة
//   lengthChange:    التغير في الطول (موجب = إدخال، سالب = حذف، صفر = استبدال)

// نتأكد أن ref المكتوب يطابق التسلسل الحقيقي عند هذا الموضع
function checkReferenceMatches(sequence, position, ref) {
  var actual = sequence.substring(position - 1, position - 1 + ref.length);

  if (actual !== ref) {
    throw new Error("عدم تطابق ref: الموجود عند " + position + " هو " + actual + " وليس " + ref + ".");
  }
}

function applySubstitution(sequence, position, ref, alt) {
  if (findInvalidBase(ref) !== "" || ref === "" || findInvalidBase(alt) !== "" || alt === "") {
    throw new Error("SUB يتطلب ref و alt من A/T/C/G.");
  }
  if (ref.length !== alt.length) {
    throw new Error("SUB يتطلب ref و alt بنفس الطول.");
  }
  if (position < 1 || position + ref.length - 1 > sequence.length) {
    throw new Error("الموضع خارج حدود التسلسل.");
  }
  if (ref === alt) {
    throw new Error("ref و alt متطابقان (لا توجد طفرة).");
  }
  checkReferenceMatches(sequence, position, ref);

  var before = sequence.substring(0, position - 1);
  var after = sequence.substring(position - 1 + ref.length);

  return { mutatedSequence: before + alt + after, lengthChange: 0 };
}

function applyDeletion(sequence, position, ref) {
  if (findInvalidBase(ref) !== "" || ref === "") {
    throw new Error("DEL يتطلب ref (النيوكليوتيدات المحذوفة).");
  }
  if (position < 1 || position + ref.length - 1 > sequence.length) {
    throw new Error("الموضع خارج حدود التسلسل.");
  }
  checkReferenceMatches(sequence, position, ref);

  var before = sequence.substring(0, position - 1);
  var after = sequence.substring(position - 1 + ref.length);

  return { mutatedSequence: before + after, lengthChange: -ref.length };
}

// الإدخال يكون بعد الموضع pos مباشرة
function applyInsertion(sequence, position, alt) {
  if (findInvalidBase(alt) !== "" || alt === "") {
    throw new Error("INS يتطلب alt من A/T/C/G.");
  }
  if (position < 1 || position > sequence.length) {
    throw new Error("pos يجب أن يكون بين 1 وطول التسلسل (الإدخال بعد pos).");
  }

  var before = sequence.substring(0, position);
  var after = sequence.substring(position);

  return { mutatedSequence: before + alt + after, lengthChange: alt.length };
}

// variant = { type, position, ref, alt }
function applyVariant(sequence, variant) {
  if (isNaN(variant.position)) {
    throw new Error("pos غير صالح.");
  }

  if (variant.type === "SUB") {
    return applySubstitution(sequence, variant.position, variant.ref, variant.alt);
  }
  if (variant.type === "DEL") {
    return applyDeletion(sequence, variant.position, variant.ref);
  }
  if (variant.type === "INS") {
    return applyInsertion(sequence, variant.position, variant.alt);
  }

  throw new Error("نوع غير مدعوم (المسموح SUB / INS / DEL).");
}
