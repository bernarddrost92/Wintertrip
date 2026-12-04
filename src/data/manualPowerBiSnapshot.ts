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
  // Power BI's own "Last Refresh Date" line from the screenshot.
  updatedAt: '2026-12-04T05:11:00+01:00',

  // All twelve teams are in the Final Ranking table (Antwerpen #12), so
  // every Net FTE rank 1–12 belongs to a visible team — no hidden rank.
  // Antwerpen's blank "Placements Extra" cell is 0.
  standings: [
    { finalRanking: 1, team: 'Zwolle', vcdbRanking: 1, vcdbScore: 28809.16, placementsInScope: 213, placementsExtraHoursRule: 9, netFteRanking: 3, netFte: 0.29, factor: 1.7, finalScore: 48975.57 },
    { finalRanking: 2, team: 'Maastricht', vcdbRanking: 5, vcdbScore: 18940.04, placementsInScope: 149, placementsExtraHoursRule: 3, netFteRanking: 1, netFte: 9.0, factor: 2.5, finalScore: 47350.09 },
    { finalRanking: 3, team: 'Arnhem', vcdbRanking: 2, vcdbScore: 25304.96, placementsInScope: 230, placementsExtraHoursRule: 11, netFteRanking: 10, netFte: -11.71, factor: 1.3, finalScore: 32896.44 },
    { finalRanking: 4, team: 'Rotterdam', vcdbRanking: 3, vcdbScore: 21856.24, placementsInScope: 213, placementsExtraHoursRule: 13, netFteRanking: 12, netFte: -15.1, factor: 1.0, finalScore: 21856.24 },
    { finalRanking: 5, team: 'Groningen', vcdbRanking: 6, vcdbScore: 14928.98, placementsInScope: 103, placementsExtraHoursRule: 4, netFteRanking: 8, netFte: -3.2, factor: 1.3, finalScore: 19407.67 },
    { finalRanking: 6, team: 'Alkmaar', vcdbRanking: 4, vcdbScore: 19320.37, placementsInScope: 187, placementsExtraHoursRule: 2, netFteRanking: 11, netFte: -14.95, factor: 1.0, finalScore: 19320.37 },
    { finalRanking: 7, team: 'Breda', vcdbRanking: 9, vcdbScore: 8739.71, placementsInScope: 82, placementsExtraHoursRule: 5, netFteRanking: 2, netFte: 1.35, factor: 2.0, finalScore: 17479.41 },
    { finalRanking: 8, team: 'Eindhoven', vcdbRanking: 8, vcdbScore: 10062.98, placementsInScope: 101, placementsExtraHoursRule: 7, netFteRanking: 4, netFte: -1.45, factor: 1.5, finalScore: 15094.46 },
    { finalRanking: 9, team: 'Leeuwarden', vcdbRanking: 7, vcdbScore: 10731.98, placementsInScope: 114, placementsExtraHoursRule: 8, netFteRanking: 9, netFte: -3.8, factor: 1.3, finalScore: 13951.58 },
    { finalRanking: 10, team: 'Utrecht', vcdbRanking: 11, vcdbScore: 7138.45, placementsInScope: 107, placementsExtraHoursRule: 2, netFteRanking: 5, netFte: -1.45, factor: 1.4, finalScore: 9993.83 },
    { finalRanking: 11, team: 'Middelburg', vcdbRanking: 10, vcdbScore: 7444.06, placementsInScope: 88, placementsExtraHoursRule: 11, netFteRanking: 6, netFte: -1.6, factor: 1.3, finalScore: 9677.28 },
    { finalRanking: 12, team: 'Antwerpen', vcdbRanking: 12, vcdbScore: 5165.23, placementsInScope: 14, placementsExtraHoursRule: 0, netFteRanking: 7, netFte: -3.0, factor: 1.3, finalScore: 6714.8 },
  ],
};
