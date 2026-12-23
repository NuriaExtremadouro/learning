// Every form a `grammar-verbs` Course entry can ask for (spec: docs/specs/grammar-verbs.md).
// - `rule`: base + suffix, the same for every verb type unless `byType` overrides it.
// - `byType`: a rule per verb type. `null`: the form doesn't exist, or is rare or unnatural, for that type (never asked).
// - `replaceEnding`: replaces the end of the dictionary form instead (ある -> ない, する -> できる).
// - `derived`: a variant. Conjugates `of` (an ichidan verb, e.g. 書ける), then applies `as` to it.
// Course entries list forms by `id`. Add new forms at the end of their group.
// `src/shared/content/__tests__/content.test.ts` checks the conjugations: run `npm run test` after editing.

const notForAruOrHonorifics = { aru: null, irassharu: null, kudasaru: null } as const

export default [
  // Bases
  { id: 'base-1', label: { es: 'Base 1' }, rule: { base: '1' }, byType: { aru: null } },
  { id: 'base-2', label: { es: 'Base 2' }, rule: { base: '2' } },
  { id: 'base-3', label: { es: 'Base 3' }, rule: { base: '3' } },
  { id: 'base-4', label: { es: 'Base 4' }, rule: { base: '4' } },
  { id: 'base-5', label: { es: 'Base 5' }, rule: { base: '5' }, byType: notForAruOrHonorifics },
  { id: 'base-te', label: { es: 'Base te' }, rule: { base: 'te' } },
  { id: 'base-ta', label: { es: 'Base ta' }, rule: { base: 'ta' } },

  // Polite
  { id: 'polite-present', label: { es: 'Presente cortés' }, rule: { base: '2', suffix: 'ます' } },
  { id: 'polite-negative', label: { es: 'Presente negativo cortés' }, rule: { base: '2', suffix: 'ません' } },
  { id: 'polite-past', label: { es: 'Pasado cortés' }, rule: { base: '2', suffix: 'ました' } },
  { id: 'polite-past-negative', label: { es: 'Pasado negativo cortés' }, rule: { base: '2', suffix: 'ませんでした' } },

  // Plain
  { id: 'present', label: { es: 'Presente' }, rule: { base: '3' } },
  {
    id: 'negative',
    label: { es: 'Presente negativo' },
    rule: { base: '1', suffix: 'ない' },
    byType: { aru: { replaceEnding: 'ある', with: 'ない' } },
  },
  { id: 'past', label: { es: 'Pasado' }, rule: { base: 'ta' } },
  {
    id: 'past-negative',
    label: { es: 'Pasado negativo' },
    rule: { base: '1', suffix: 'なかった' },
    byType: { aru: { replaceEnding: 'ある', with: 'なかった' } },
  },

  // Imperative and requests
  {
    id: 'imperative',
    label: { es: 'Imperativo' },
    byType: {
      godan: { base: '4' },
      iku: { base: '4' },
      irassharu: { base: '2' },
      kudasaru: { base: '2' },
      ichidan: { base: '1', suffix: 'ろ' },
      suru: { base: '1', suffix: 'ろ' },
      kuru: { base: '1', suffix: 'い' },
      aru: null,
    },
  },
  { id: 'request', label: { es: 'Petición' }, rule: { base: 'te' }, byType: { aru: null, kudasaru: null } },
  { id: 'polite-request', label: { es: 'Petición cortés' }, rule: { base: 'te', suffix: 'ください' }, byType: { aru: null, kudasaru: null } },

  // Volitional and conditional
  { id: 'volitional', label: { es: 'Volitivo' }, rule: { base: '5' }, byType: notForAruOrHonorifics },
  { id: 'polite-volitional', label: { es: 'Volitivo cortés' }, rule: { base: '2', suffix: 'ましょう' }, byType: notForAruOrHonorifics },
  { id: 'conditional', label: { es: 'Condicional' }, rule: { base: '4', suffix: 'ば' } },

  // Potential, passive and causative: each one makes a new ichidan verb
  {
    id: 'potential',
    label: { es: 'Potencial' },
    rule: { base: '4', suffix: 'る' },
    byType: {
      ichidan: { base: '1', suffix: 'られる' },
      kuru: { base: '1', suffix: 'られる' },
      suru: { replaceEnding: 'する', with: 'できる' },
      ...notForAruOrHonorifics,
    },
  },
  {
    id: 'passive',
    label: { es: 'Pasiva' },
    rule: { base: '1', suffix: 'れる' },
    byType: {
      ichidan: { base: '1', suffix: 'られる' },
      kuru: { base: '1', suffix: 'られる' },
      suru: { replaceEnding: 'する', with: 'される' },
      ...notForAruOrHonorifics,
    },
  },
  {
    id: 'causative',
    label: { es: 'Causativa' },
    rule: { base: '1', suffix: 'せる' },
    byType: {
      ichidan: { base: '1', suffix: 'させる' },
      kuru: { base: '1', suffix: 'させる' },
      suru: { replaceEnding: 'する', with: 'させる' },
      ...notForAruOrHonorifics,
    },
  },

  // Variants of the potential
  { id: 'potential-negative', label: { es: 'Potencial negativo' }, derived: { of: 'potential', as: 'negative' } },
  { id: 'potential-past', label: { es: 'Potencial pasado' }, derived: { of: 'potential', as: 'past' } },
  { id: 'potential-past-negative', label: { es: 'Potencial pasado negativo' }, derived: { of: 'potential', as: 'past-negative' } },
  { id: 'potential-polite', label: { es: 'Potencial cortés' }, derived: { of: 'potential', as: 'polite-present' } },
  { id: 'potential-polite-negative', label: { es: 'Potencial negativo cortés' }, derived: { of: 'potential', as: 'polite-negative' } },
  { id: 'potential-polite-past', label: { es: 'Potencial pasado cortés' }, derived: { of: 'potential', as: 'polite-past' } },
  { id: 'potential-polite-past-negative', label: { es: 'Potencial pasado negativo cortés' }, derived: { of: 'potential', as: 'polite-past-negative' } },

  // Variants of the passive
  { id: 'passive-negative', label: { es: 'Pasiva negativa' }, derived: { of: 'passive', as: 'negative' } },
  { id: 'passive-past', label: { es: 'Pasiva pasada' }, derived: { of: 'passive', as: 'past' } },
  { id: 'passive-past-negative', label: { es: 'Pasiva pasada negativa' }, derived: { of: 'passive', as: 'past-negative' } },
  { id: 'passive-polite', label: { es: 'Pasiva cortés' }, derived: { of: 'passive', as: 'polite-present' } },
  { id: 'passive-polite-negative', label: { es: 'Pasiva negativa cortés' }, derived: { of: 'passive', as: 'polite-negative' } },
  { id: 'passive-polite-past', label: { es: 'Pasiva pasada cortés' }, derived: { of: 'passive', as: 'polite-past' } },
  { id: 'passive-polite-past-negative', label: { es: 'Pasiva pasada negativa cortés' }, derived: { of: 'passive', as: 'polite-past-negative' } },

  // Variants of the causative
  { id: 'causative-negative', label: { es: 'Causativa negativa' }, derived: { of: 'causative', as: 'negative' } },
  { id: 'causative-past', label: { es: 'Causativa pasada' }, derived: { of: 'causative', as: 'past' } },
  { id: 'causative-past-negative', label: { es: 'Causativa pasada negativa' }, derived: { of: 'causative', as: 'past-negative' } },
  { id: 'causative-polite', label: { es: 'Causativa cortés' }, derived: { of: 'causative', as: 'polite-present' } },
  { id: 'causative-polite-negative', label: { es: 'Causativa negativa cortés' }, derived: { of: 'causative', as: 'polite-negative' } },
  { id: 'causative-polite-past', label: { es: 'Causativa pasada cortés' }, derived: { of: 'causative', as: 'polite-past' } },
  { id: 'causative-polite-past-negative', label: { es: 'Causativa pasada negativa cortés' }, derived: { of: 'causative', as: 'polite-past-negative' } },
] satisfies VerbForm[]
