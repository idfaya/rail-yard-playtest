import { Euler, Matrix4, Quaternion, Vector3 } from 'three';

/** 从静止的程序化 rig 导出；开火不读取渲染对象或动画时钟。 */
export interface WeaponRigPose {
  turretPivot: readonly number[];
  gunPivot: readonly number[];
  turretScale: readonly number[];
  gunScale: readonly number[];
  hullFixed: boolean;
  recoilHasTube: boolean;
  muzzlePoints: ReadonlyArray<readonly number[]>;
}

export interface WeaponPoseState {
  pos: { x: number; y: number; z: number };
  yaw: number;
  visualPitch: number;
  visualRoll: number;
  turretYaw: number;
  gunPitch: number;
  _susp?: { p: number; r: number };
  _flinch?: { p: number; r: number };
  _swayEst?: number;
}

const hull = new Matrix4(), turret = new Matrix4(), gun = new Matrix4(), local = new Matrix4();
const euler = new Euler(), quaternion = new Quaternion(), direction = new Vector3();
const position = new Vector3(), unit = new Vector3(1, 1, 1), scale = new Vector3();

/** 与 syncFromState 的两平面稳定器保持相同的阈值、符号及运算顺序。 */
export function authoredWeaponPose(
  state: WeaponPoseState, rig: WeaponRigPose,
  muzzle: Vector3, bore: Vector3, muzzleIndex = -1,
): void {
  const extraPitch = (state._susp?.p ?? 0) * 2.2 - (state._flinch?.p ?? 0);
  const extraRoll = (state._susp?.r ?? 0) * 1.9 + (state._swayEst ?? 0) * 2.4
    + (state._flinch?.r ?? 0);
  euler.set(-(state.visualPitch + extraPitch), state.yaw, state.visualRoll + extraRoll, 'YXZ');
  quaternion.setFromEuler(euler);
  position.set(state.pos.x, state.pos.y, state.pos.z);
  hull.compose(position, quaternion, unit);
  let yaw = state.turretYaw, pitch = state.gunPitch;
  if (Math.abs(extraPitch) + Math.abs(extraRoll) > 1e-6) {
    const cp = Math.cos(pitch);
    direction.set(Math.sin(yaw) * cp, Math.sin(pitch), Math.cos(yaw) * cp);
    euler.set(-state.visualPitch, state.yaw, state.visualRoll, 'YXZ');
    direction.applyQuaternion(quaternion.setFromEuler(euler));
    euler.set(-(state.visualPitch + extraPitch), state.yaw, state.visualRoll + extraRoll, 'YXZ');
    direction.applyQuaternion(quaternion.setFromEuler(euler).invert()).normalize();
    yaw = Math.atan2(direction.x, direction.z);
    pitch = Math.atan2(direction.y, Math.hypot(direction.x, direction.z));
  }
  local.makeRotationY(yaw).setPosition(rig.turretPivot[0], rig.turretPivot[1], rig.turretPivot[2]);
  local.scale(scale.fromArray(rig.turretScale));
  turret.multiplyMatrices(hull, local);
  local.makeRotationX(-pitch).setPosition(rig.gunPivot[0], rig.gunPivot[1], rig.gunPivot[2]);
  local.scale(scale.fromArray(rig.gunScale));
  gun.multiplyMatrices(turret, local);
  const frame = rig.hullFixed ? hull : gun;
  const index = muzzleIndex < 0 ? 0 : muzzleIndex + 1;
  muzzle.fromArray(rig.muzzlePoints[index]).applyMatrix4(frame);
  bore.set(0, 0, 1).transformDirection(frame);
}
