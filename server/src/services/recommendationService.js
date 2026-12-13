function getContentBasedRecommendations(currentProduct, candidates, preferredSize = null, limit = 3) {
  const setA = new Set(currentProduct.tags || []);

  return candidates
    .filter((c) => String(c._id) !== String(currentProduct._id))
    .map((candidate) => {
      const setB = new Set(candidate.tags || []);
      const intersection = [...setA].filter((t) => setB.has(t)).length;
      const union = new Set([...setA, ...setB]).size;
      const jaccard = union > 0 ? intersection / union : 0;
      const fitBonus = candidate.fitType === currentProduct.fitType ? 0.2 : 0;
      let stockBonus = 0;

      if (preferredSize) {
        const v = (candidate.variants || []).find((item) => item.size === preferredSize);
        if (v && v.stock - v.reserved > 0) stockBonus = 0.35;
      }

      return { product: candidate, score: 0.65 * jaccard + fitBonus + stockBonus };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.product);
}

module.exports = { getContentBasedRecommendations };