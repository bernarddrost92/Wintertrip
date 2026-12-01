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
  updatedAt: '2026-12-01',

  // The Net FTE ranking runs 1–12 while this screenshot shows 11 Final
  // Ranking rows: rank #7 belongs to a team not shown here (Antwerpen —
  // its row is cut off below the visible table).
  standings: [
    { finalRanking: 1, team: 'Zwolle', vcdbRanking: 1, vcdbScore: 28736.63, placementsInScope: 209, placementsExtraHoursRule: 7, netFteRanking: 3, netFte: 0.29, factor: 1.7, finalScore: 48852.27 },
    { finalRanking: 2, team: 'Maastricht', vcdbRanking: 5, vcdbScore: 18962.48, placementsInScope: 145, placementsExtraHoursRule: 3, netFteRanking: 1, netFte: 9.0, factor: 2.5, finalScore: 47406.21 },
    { finalRanking: 3, team: 'Arnhem', vcdbRanking: 2, vcdbScore: 24633.78, placementsInScope: 220, placementsExtraHoursRule: 10, netFteRanking: 10, netFte: -11.26, factor: 1.3, finalScore: 32023.92 },
    { finalRanking: 4, team: 'Rotterdam', vcdbRanking: 3, vcdbScore: 21613.63, placementsInScope: 207, placementsExtraHoursRule: 15, netFteRanking: 12, netFte: -15.1, factor: 1.0, finalScore: 21613.63 },
    { finalRanking: 5, team: 'Alkmaar', vcdbRanking: 4, vcdbScore: 19930.0, placementsInScope: 183, placementsExtraHoursRule: 3, netFteRanking: 11, netFte: -14.95, factor: 1.0, finalScore: 19930.0 },
    { finalRanking: 6, team: 'Groningen', vcdbRanking: 6, vcdbScore: 14711.27, placementsInScope: 101, placementsExtraHoursRule: 5, netFteRanking: 8, netFte: -3.2, factor: 1.3, finalScore: 19124.65 },
    { finalRanking: 7, team: 'Breda', vcdbRanking: 9, vcdbScore: 8759.5, placementsInScope: 82, placementsExtraHoursRule: 5, netFteRanking: 2, netFte: 0.47, factor: 2.0, finalScore: 17519.0 },
    { finalRanking: 8, team: 'Eindhoven', vcdbRanking: 8, vcdbScore: 10289.39, placementsInScope: 97, placementsExtraHoursRule: 7, netFteRanking: 4, netFte: -1.45, factor: 1.5, finalScore: 15434.08 },
    { finalRanking: 9, team: 'Leeuwarden', vcdbRanking: 7, vcdbScore: 10389.1, placementsInScope: 111, placementsExtraHoursRule: 9, netFteRanking: 9, netFte: -3.8, factor: 1.3, finalScore: 13505.83 },
    { finalRanking: 10, team: 'Utrecht', vcdbRanking: 11, vcdbScore: 6743.69, placementsInScope: 94, placementsExtraHoursRule: 2, netFteRanking: 5, netFte: -1.45, factor: 1.4, finalScore: 9441.16 },
    { finalRanking: 11, team: 'Middelburg', vcdbRanking: 10, vcdbScore: 7211.17, placementsInScope: 87, placementsExtraHoursRule: 11, netFteRanking: 6, netFte: -1.6, factor: 1.3, finalScore: 9374.53 },
  ],
};
