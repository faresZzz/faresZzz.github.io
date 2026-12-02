// One colour per predictor arm, used by every SLD figure (Manim palette, on the dark board).
export const ARMS = [
  { key: 'off', label: 'free MLP', color: '#e8eaef' },
  { key: 'koop-bounded', label: 'Koopman, r ≤ 1', color: '#58c4dd' },
  { key: 'koop-unit', label: 'Koopman, r = 1', color: '#9a72ac' },
  { key: 'koop-oracle', label: 'Koopman, true basis given', color: '#5cd0b3' },
  { key: 'ham', label: 'Hamiltonian', color: '#fc6255' },
  { key: 'ham-D', label: 'Hamiltonian + learned friction', color: '#f7d96f' },
] as const;

export const CELLS = [
  { key: 'osc_c0', label: 'Oscillators, no friction' },
  { key: 'osc_c010', label: 'Oscillators, friction 0.1' },
  { key: 'pend_z0', label: 'Pendulum, no friction' },
  { key: 'pend_z010', label: 'Pendulum, friction' },
] as const;

export const armColor = (k: string) => ARMS.find((a) => a.key === k)?.color ?? '#9aa1b0';
export const armLabel = (k: string) => ARMS.find((a) => a.key === k)?.label ?? k;
