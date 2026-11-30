/**
 * Today's manual Power BI snapshot — the official Final Ranking table,
 * pasted by hand from a screenshot, never a live feed. This is the ONLY
 * file that needs to change for a new day's screenshot: copy every team's
 * row exactly as the table shows it. services/missionSnapshot.ts derives
 * Zwolle's own position, FTE ranking, factor, Top 3 and FTE milestones from
 * these rows, and services/netFteProjection.ts projects them — nothing is
 * typed in twice.
 */

/** The team this app is for — its row is the one highlighted everywhere. */
export const OWN_TEAM = 'Zwolle';

/** One row of Power BI's Final Ranking table, exactly as shown. */
export interface PowerBiStandingRow {
  finalRanking: number;
  team: string;
  vcdbRanking: number;
  vcdbScore: number;
  placementsInScope: number;
  /** A blank cell in the table is 0. */
  placementsExtraHoursRule: number;
  /** Position in the Net FTE ranking. That ranking can hold teams that are
   * not in the Final Ranking table (see hiddenNetFteRanks). */
  netFteRanking: number;
  netFte: number;
  factor: number;
  /** The table's own Final Score — never re-derived here. */
  finalScore: number;
}

export interface ManualPowerBiSnapshot {
  updatedAt: string;
  standings: PowerBiStandingRow[];
}

export const MANUAL_POWER_BI_SNAPSHOT: ManualPowerBiSnapshot = {
  // Date-only: the "last refresh" line was cut off in this screenshot, so
  // updatedAt stays a bare date (the day it was shared) rather than a
  // fabricated time.
  updatedAt: '2026-11-30',

  // The Net FTE ranking runs 1–12 while this screenshot shows 11 Final
  // Ranking rows: rank #7 belongs to a team not shown here (Antwerpen —
  // its row is cut off below the visible table).
  standings: [
    { finalRanking: 1, team: 'Zwolle', vcdbRanking: 1, vcdbScore: 28624.53, placementsInScope: 208, placementsExtraHoursRule: 9, netFteRanking: 2, netFte: 0.39, factor: 2.0, finalScore: 57249.07 },
    { finalRanking: 2, team: 'Maastricht', vcdbRanking: 5, vcdbScore: 18951.36, placementsInScope: 145, placementsExtraHoursRule: 3, netFteRanking: 1, netFte: 8.3, factor: 2.5, finalScore: 47378.39 },
    { finalRanking: 3, team: 'Arnhem', vcdbRanking: 2, vcdbScore: 24330.81, placementsInScope: 215, placementsExtraHoursRule: 11, netFteRanking: 10, netFte: -11.11, factor: 1.3, finalScore: 31630.05 },
    { finalRanking: 4, team: 'Rotterdam', vcdbRanking: 3, vcdbScore: 21604.17, placementsInScope: 204, placementsExtraHoursRule: 14, netFteRanking: 11, netFte: -14.2, factor: 1.0, finalScore: 21604.17 },
    { finalRanking: 5, team: 'Alkmaar', vcdbRanking: 4, vcdbScore: 19802.52, placementsInScope: 176, placementsExtraHoursRule: 3, netFteRanking: 12, netFte: -15.35, factor: 1.0, finalScore: 19802.52 },
    { finalRanking: 6, team: 'Groningen', vcdbRanking: 6, vcdbScore: 14671.99, placementsInScope: 98, placementsExtraHoursRule: 3, netFteRanking: 8, netFte: -3.1, factor: 1.3, finalScore: 19073.58 },
    { finalRanking: 7, team: 'Eindhoven', vcdbRanking: 8, vcdbScore: 10038.99, placementsInScope: 87, placementsExtraHoursRule: 6, netFteRanking: 4, netFte: -1.45, factor: 1.5, finalScore: 15058.48 },
    { finalRanking: 8, team: 'Breda', vcdbRanking: 9, vcdbScore: 8394.13, placementsInScope: 77, placementsExtraHoursRule: 5, netFteRanking: 3, netFte: -0.15, factor: 1.7, finalScore: 14270.02 },
    { finalRanking: 9, team: 'Leeuwarden', vcdbRanking: 7, vcdbScore: 10525.18, placementsInScope: 110, placementsExtraHoursRule: 8, netFteRanking: 9, netFte: -3.8, factor: 1.3, finalScore: 13682.74 },
    { finalRanking: 10, team: 'Middelburg', vcdbRanking: 10, vcdbScore: 7228.14, placementsInScope: 86, placementsExtraHoursRule: 10, netFteRanking: 5, netFte: -1.6, factor: 1.4, finalScore: 10119.4 },
    { finalRanking: 11, team: 'Utrecht', vcdbRanking: 11, vcdbScore: 6732.08, placementsInScope: 93, placementsExtraHoursRule: 2, netFteRanking: 6, netFte: -2.05, factor: 1.3, finalScore: 8751.71 },
  ],
};
