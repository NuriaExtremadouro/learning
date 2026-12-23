// Small hand-picked verb sets used by `grammar-verbs` Course entries (`verbSetIds`).
// Like word sets, plus the verb `type` (ichidan, godan, suru, kuru, iku, aru, irassharu, kudasaru).
// The type is never guessed: write it for every verb (e.g. 帰る looks ichidan but is godan).
// Verb ids are unique across words.ts, every word set and every verb set (D29).
export default [
  {
    id: 'first-verbs',
    verbs: [
      { id: 'vb-1', meaning: { es: 'comer' }, kana: 'たべる', kanji: '食べる', type: 'ichidan' },
      { id: 'vb-2', meaning: { es: 'ver' }, kana: 'みる', kanji: '見る', type: 'ichidan' },
      { id: 'vb-3', meaning: { es: 'escribir' }, kana: 'かく', kanji: '書く', type: 'godan' },
      { id: 'vb-4', meaning: { es: 'leer' }, kana: 'よむ', kanji: '読む', type: 'godan' },
      { id: 'vb-5', meaning: { es: 'hablar' }, kana: 'はなす', kanji: '話す', type: 'godan' },
      { id: 'vb-6', meaning: { es: 'esperar' }, kana: 'まつ', kanji: '待つ', type: 'godan' },
      { id: 'vb-7', meaning: { es: 'volver (a casa)' }, kana: 'かえる', kanji: '帰る', type: 'godan' },
      { id: 'vb-8', meaning: { es: 'estudiar' }, kana: 'べんきょうする', kanji: '勉強する', type: 'suru' },
      { id: 'vb-9', meaning: { es: 'venir' }, kana: 'くる', kanji: '来る', type: 'kuru' },
      { id: 'vb-10', meaning: { es: 'ir' }, kana: 'いく', kanji: '行く', type: 'iku' },
      { id: 'vb-11', meaning: { es: 'haber; estar (cosas)' }, kana: 'ある', type: 'aru' },
      { id: 'vb-12', meaning: { es: 'ir; venir; estar (honorífico)' }, kana: 'いらっしゃる', type: 'irassharu' },
      { id: 'vb-13', meaning: { es: 'dar (a mí; honorífico)' }, kana: 'くださる', kanji: '下さる', type: 'kudasaru' },
    ],
  },
] satisfies VerbSet[]
