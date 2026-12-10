import type { ArmorModel, ArmorPlate } from './armor.ts';
import type { MatchRuleset } from './matchRuleset.ts';
import type { FleetTankSpec } from '../vehicles/specContracts.ts';

export function brickYardCombatSpec(
  spec: FleetTankSpec,
  yard: NonNullable<MatchRuleset['yardDefense']>,
  roadblock = false,
): FleetTankSpec {
  if (spec.id !== 'm48a5_patton') return spec;

  const tuning = yard.pattonGunnery;
  const armor: FleetTankSpec['armor'] & Pick<ArmorModel, 'collisionShells'> = structuredClone(spec.armor);
  const tunePlate = (plate: ArmorPlate): void => {
    const values = tuning.armor[plate.name];
    if (plate.kind !== 'main' || !values) return;
    const [thickness, materialFactor] = values;
    plate.physicalMm = thickness;
    const normalMm = Math.round(thickness * materialFactor);
    const reinforcement = roadblock ? yard.roadblock.armor[plate.name] : undefined;
    plate.keMm = reinforcement?.[0] ?? normalMm;
    plate.ceMm = reinforcement?.[1] ?? normalMm;
  };

  for (const plate of [...armor.hullPlates, ...armor.turretPlates]) tunePlate(plate);
  // Calibrated collision faces and gun-window pieces can own separate plate
  // records. Apply the same values to every plate the trace can return.
  for (const cells of [armor.collisionShells?.hull, armor.collisionShells?.turret]) {
    for (const cell of cells ?? []) {
      for (const face of cell.faces) {
        tunePlate(face.plate);
        for (const piece of face.gunSplit?.pieces ?? []) tunePlate(piece.plate);
      }
    }
  }

  const shells = spec.gun.shells.map(round => ({ ...round, ...tuning.rounds[round.type] }));
  return { ...spec, armor, gun: { ...spec.gun, shells } };
}
