// يجمع كل الخطوات: طفرة -> ترجمة -> تصنيف.

function analyzeVariant(referenceSequence, variant) {
  var mutation = applyVariant(referenceSequence, variant);

  var refProtein = translateDna(referenceSequence);
  var altProtein = translateDna(mutation.mutatedSequence);

  var classification = classifyVariant(refProtein, altProtein, variant.type, mutation.lengthChange);

  return {
    refProtein: refProtein,
    altProtein: altProtein,
    mutatedSequence: mutation.mutatedSequence,
    lengthChange: mutation.lengthChange,
    className: classification.name,
    level: classification.level,
    hgvs: classification.hgvs,
    diffIndex: classification.diffIndex
  };
}
