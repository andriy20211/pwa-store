function computeSizeRecommendation(product, metrics) {
  if (!product || !metrics || !metrics.height || !metrics.weight) return null;

  const { height, weight, chest, preferredFit = 'regular' } = metrics;
  const effectiveChest = chest
    ? Number(chest)
    : Math.round(0.52 * Number(weight) + 0.28 * Number(height) + 6.5);

  const fitShiftMap = { slim: -1, regular: 0, oversize: 1 };
  const desiredOffset = (fitShiftMap[preferredFit] || 0) - (fitShiftMap[product.fitType] || 0);

  const { runsSmallCount = 0, trueToSizeCount = 0, runsLargeCount = 0 } = product.fitStats || {};
  const totalReviews = runsSmallCount + trueToSizeCount + runsLargeCount;
  const isRunningSmall = totalReviews >= 5 && runsSmallCount / totalReviews > 0.55;
  const isRunningLarge = totalReviews >= 5 && runsLargeCount / totalReviews > 0.5;

  const scored = (product.sizeChart || []).map((entry) => {
    const chestMid = (entry.chestMin + entry.chestMax) / 2;
    const chestHalf = Math.max((entry.chestMax - entry.chestMin) / 2, 2.5);
    const heightMid = (entry.heightMin + entry.heightMax) / 2;
    const heightHalf = Math.max((entry.heightMax - entry.heightMin) / 2, 3.5);

    const chestDiff = Math.abs(effectiveChest - chestMid) / chestHalf;
    const heightDiff = Math.abs(Number(height) - heightMid) / heightHalf;

    let fitPenalty = 0;
    if (desiredOffset > 0 && effectiveChest >= chestMid) fitPenalty += 0.35;
    if (desiredOffset < 0 && effectiveChest <= chestMid) fitPenalty += 0.35;

    let reviewPenalty = 0;
    if (isRunningSmall && effectiveChest >= chestMid - 1) reviewPenalty += 0.4;
    if (isRunningLarge && effectiveChest <= chestMid + 1) reviewPenalty += 0.35;

    const penalty = 0.7 * chestDiff + 0.3 * heightDiff + fitPenalty + reviewPenalty;
    const variant = (product.variants || []).find((v) => v.size === entry.size);
    const availableStock = variant ? Math.max(0, variant.stock - variant.reserved) : 0;

    return { size: entry.size, penalty: Number(penalty.toFixed(3)), inStock: availableStock > 0, availableStock };
  });

  scored.sort((a, b) => a.penalty - b.penalty);
  const primary = scored[0];
  const secondary = scored[1] || null;
  const isBorderline = Boolean(secondary && secondary.penalty - primary.penalty < 0.25);
  const confidence = Math.min(98, Math.max(68, Math.round(100 - primary.penalty * 18)));

  return { primary, secondary: isBorderline ? secondary : null, isBorderline, confidence, effectiveChest, isEstimatedChest: !chest, isRunningSmall, isRunningLarge };
}

module.exports = { computeSizeRecommendation };