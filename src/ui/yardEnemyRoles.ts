import type { YardEnemyRole } from '../sim/matchRuleset.ts';

export const YARD_ENEMY_ROLES: Readonly<Record<YardEnemyRole, { label: string; color: number; stripes: number }>> = {
  patrol: { label: 'Patrol', color: 0xb9c8ae, stripes: 1 },
  runner: { label: 'Runner', color: 0xe8c353, stripes: 2 },
  gunner: { label: 'Gunner', color: 0xe2855f, stripes: 3 },
  guard: { label: 'Guard', color: 0x76bddd, stripes: 4 },
};
