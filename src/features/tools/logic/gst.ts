import { roundPaise } from "./format.ts";

/** Works to the paisa. "exclusive" adds GST to the amount, "inclusive" takes it out. */
export function calculateGst(amount: number, calculationType: "exclusive" | "inclusive", gstRate: number) {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  const safeRate = Number.isFinite(gstRate) ? Math.max(0, gstRate) : 0;

  const netAmount = calculationType === "exclusive" ? safeAmount : roundPaise(safeAmount / (1 + safeRate / 100));
  const totalGst = calculationType === "exclusive" ? roundPaise((safeAmount * safeRate) / 100) : roundPaise(safeAmount - netAmount);
  const cgstAmount = roundPaise(totalGst / 2);

  return {
    netAmount,
    totalGst,
    grossAmount: roundPaise(netAmount + totalGst),
    cgstAmount,
    sgstAmount: roundPaise(totalGst - cgstAmount),
    igstAmount: totalGst,
  };
}
