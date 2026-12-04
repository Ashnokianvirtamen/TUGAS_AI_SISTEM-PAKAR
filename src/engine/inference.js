import { CAUSES, RULES, SYMPTOMS } from '../data/knowledgeBase.js';

/**
 * Menjalankan mesin inferensi Forward Chaining + Certainty Factor (CF).
 *
 * Rumus CF untuk setiap rule (gejala tunggal):
 *   CF(H, E) = CF_pakar * CF_user
 *
 * Rumus kombinasi dua nilai CF positif (CF_combine):
 *   CF_combine(CF1, CF2) = CF1 + CF2 * (1 - CF1)
 *
 * @param {Record<string, number>} userAnswers - Peta symptomId -> nilai CF user (0..1)
 * @returns {object} Hasil diagnosa lengkap beserta jejak inferensi (trace)
 */
export function runDiagnosis(userAnswers) {
  const symptomMap = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s]));

  // 1. Forward Chaining: kumpulkan fakta gejala yang memiliki CF_user > 0
  const activeFacts = Object.entries(userAnswers)
    .filter(([, cfUser]) => cfUser > 0)
    .map(([symptomId, cfUser]) => ({
      symptomId,
      cfUser,
      symptom: symptomMap[symptomId],
    }));

  // 2. Evaluasi setiap hipotesis/penyebab berdasarkan rule yang terpicu
  const evaluations = CAUSES.map((cause) => {
    const relatedRules = RULES.filter((rule) => rule.causeId === cause.id);
    const matchedRules = [];

    for (const rule of relatedRules) {
      const cfUser = userAnswers[rule.symptomId] ?? 0;
      if (cfUser > 0) {
        const cfGejala = Number((rule.cfPakar * cfUser).toFixed(4));
        matchedRules.push({
          ruleId: rule.id,
          symptomId: rule.symptomId,
          symptomQuestion: symptomMap[rule.symptomId]?.question ?? '',
          cfPakar: rule.cfPakar,
          cfUser,
          cfGejala,
        });
      }
    }

    // Urutkan rule terpicu dari kontribusi CF terbesar agar mudah dibaca
    matchedRules.sort((a, b) => b.cfGejala - a.cfGejala);

    // 3. Hitung CF Combine secara sekuensial
    let cfCombine = 0;
    const combineSteps = [];

    matchedRules.forEach((item, index) => {
      if (index === 0) {
        cfCombine = item.cfGejala;
        combineSteps.push({
          step: 1,
          formula: `CF1 = ${item.cfGejala.toFixed(4)}`,
          result: cfCombine,
        });
      } else {
        const prev = cfCombine;
        cfCombine = prev + item.cfGejala * (1 - prev);
        combineSteps.push({
          step: index + 1,
          formula: `${prev.toFixed(4)} + ${item.cfGejala.toFixed(4)} × (1 - ${prev.toFixed(4)})`,
          result: Number(cfCombine.toFixed(4)),
        });
      }
    });

    const percentage = Number((cfCombine * 100).toFixed(1));

    return {
      cause,
      cfFinal: Number(cfCombine.toFixed(4)),
      percentage,
      matchedRules,
      totalRulesForCause: relatedRules.length,
      combineSteps,
    };
  });

  // 4. Urutkan penyebab dari nilai CF tertinggi
  const rankedResults = evaluations
    .filter((item) => item.cfFinal > 0)
    .sort((a, b) => b.cfFinal - a.cfFinal);

  return {
    activeFacts,
    rankedResults,
    primaryDiagnosis: rankedResults[0] ?? null,
    secondaryDiagnoses: rankedResults.slice(1),
    timestamp: new Date().toISOString(),
  };
}

/**
 * Mengembalikan label interpretasi tingkat keyakinan berdasarkan persentase CF.
 */
export function getConfidenceBadge(percentage) {
  if (percentage >= 80) {
    return { label: 'Sangat Kuat', tone: 'high' };
  }
  if (percentage >= 60) {
    return { label: 'Kuat', tone: 'medium' };
  }
  if (percentage >= 40) {
    return { label: 'Cukup Mungkin', tone: 'low' };
  }
  return { label: 'Kemungkinan Kecil', tone: 'minimal' };
}
