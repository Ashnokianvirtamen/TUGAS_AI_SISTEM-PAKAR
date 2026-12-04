import { CAUSES, RULES, SYMPTOMS } from '../data/knowledgeBase';

/**
 * Menjalankan mesin inferensi Forward Chaining + Certainty Factor (CF).
 *
 * Rumus:
 * 1. CF_gejala = CF_pakar * CF_user
 * 2. CF_combine(CF1, CF2) = CF1 + CF2 * (1 - CF1)   [untuk nilai positif]
 *
 * @param {Record<string, number>} userAnswers - Peta symptomId -> nilai CF user (0 .. 1)
 * @returns {object} Hasil diagnosa lengkap beserta jejak inferensi (trace)
 */
export function runDiagnosis(userAnswers) {
  const symptomMap = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s]));

  const selectedSymptoms = Object.entries(userAnswers)
    .filter(([, cfUser]) => cfUser > 0)
    .map(([symptomId, cfUser]) => ({
      ...symptomMap[symptomId],
      cfUser,
    }));

  const results = CAUSES.map((cause) => {
    const causeRules = RULES.filter((rule) => rule.causeId === cause.id);

    const matchedRules = [];
    let cfCombine = 0;

    causeRules.forEach((rule) => {
      const cfUser = userAnswers[rule.symptomId] ?? 0;
      if (cfUser > 0) {
        const cfSymptom = Number((rule.cfExpert * cfUser).toFixed(4));
        const prevCf = cfCombine;

        if (matchedRules.length === 0) {
          cfCombine = cfSymptom;
        } else {
          cfCombine = Number((prevCf + cfSymptom * (1 - prevCf)).toFixed(4));
        }

        matchedRules.push({
          ruleId: rule.id,
          symptomId: rule.symptomId,
          symptomName: symptomMap[rule.symptomId]?.name ?? rule.symptomId,
          cfExpert: rule.cfExpert,
          cfUser,
          cfSymptom,
          prevCf: matchedRules.length === 0 ? null : prevCf,
          combinedAfter: cfCombine,
        });
      }
    });

    const percentage = Number((cfCombine * 100).toFixed(1));

    return {
      cause,
      cfFinal: cfCombine,
      percentage,
      matchedRules,
      totalRules: causeRules.length,
      coverage: matchedRules.length / causeRules.length,
    };
  })
    .filter((item) => item.cfFinal > 0)
    .sort((a, b) => {
      if (b.cfFinal !== a.cfFinal) return b.cfFinal - a.cfFinal;
      return b.matchedRules.length - a.matchedRules.length;
    });

  return {
    selectedSymptoms,
    results,
    topDiagnosis: results[0] ?? null,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Mengembalikan label tingkat keyakinan berdasarkan persentase CF akhir.
 */
export function getConfidenceBadge(percentage) {
  if (percentage >= 80) return { label: 'Sangat Kuat', tone: 'high' };
  if (percentage >= 60) return { label: 'Kuat', tone: 'medium' };
  if (percentage >= 40) return { label: 'Cukup Mungkin', tone: 'low' };
  return { label: 'Kemungkinan Kecil', tone: 'minimal' };
}
