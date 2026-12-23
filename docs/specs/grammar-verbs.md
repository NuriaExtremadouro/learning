# Scope

Describing the behaviour of the grammar-verbs exercise: the user is asked to write a verb in a given form (a base or a conjugated form), and the app checks the answer by applying the conjugation rules.

# Background

Verb conjugation depends on the type of verb and, for godan verbs, on their last kana. The exercise doesn't store the answers: it calculates the correct one from the verb and the rules, so new verbs and forms can be added as content.

The exercise is only available in the Course section, as a new Course entry type called `grammar-verbs` (Spanish label: "Conjugar verbos"). Unlike the vocabulary exercises, its content (which verbs, which forms, how many questions) is configured per Course entry.

Terms used here:
- A **form** is any conjugation the user can be asked for. Japanese doesn't really have tenses, so "form" is the umbrella term.
- A **base** is one of the 7 forms every verb has (base 1, 2, 3, 4, 5, te and ta). They are the building blocks of every other form.
- A **conjugated form** is built from a base plus a suffix (e.g. "present negative" = base 1 + ない).

# Implementation details

## Verb types and bases

There are eight verb types: `ichidan`, `godan`, and the irregular `suru`, `kuru`, `iku`, `aru`, `irassharu` and `kudasaru`. The type is always specified in the content and never guessed, because some verbs look like one type and belong to another (e.g. ichidan-looking godan verbs).

Every verb has 7 bases. In the tables below, "replace" means replacing the last kana of the verb, in its kana form and in its kanji form. The kanji at the start of the word are kept as they are.

### Ichidan

Take 食べる (たべる, "taberu") as an example:

| Base | Rule | Example |
|---|---|---|
| Base 1 | Drop る | たべ |
| Base 2 | Drop る | たべ |
| Base 3 | The dictionary form | たべる |
| Base 4 | Replace る with れ | たべれ |
| Base 5 | Replace る with よう | たべよう |
| Base te | Replace る with て | たべて |
| Base ta | Replace る with た | たべた |

### Godan

The bases depend on the last kana of the verb in its kana form (the ending group). Base 3 is always the dictionary form.

| Ending | Base 1 | Base 2 | Base 3 | Base 4 | Base 5 | Base te | Base ta | Example (base 1 / te) |
|---|---|---|---|---|---|---|---|---|
| う | わ | い | う | え | おう | って | った | 会う: あわ / あって |
| つ | た | ち | つ | て | とう | って | った | 待つ: また / まって |
| る | ら | り | る | れ | ろう | って | った | 取る: とら / とって |
| ぶ | ば | び | ぶ | べ | ぼう | んで | んだ | 遊ぶ: あそば / あそんで |
| む | ま | み | む | め | もう | んで | んだ | 読む: よま / よんで |
| ぬ | な | に | ぬ | ね | のう | んで | んだ | 死ぬ: しな / しんで |
| く | か | き | く | け | こう | いて | いた | 書く: かか / かいて |
| ぐ | が | ぎ | ぐ | げ | ごう | いで | いだ | 急ぐ: いそが / いそいで |
| す | さ | し | す | せ | そう | して | した | 話す: はなさ / はなして |

### Irregular: suru, kuru and iku

| Type | Base 1 | Base 2 | Base 3 | Base 4 | Base 5 | Base te | Base ta |
|---|---|---|---|---|---|---|---|
| `suru`: する ("hacer") | し | し | する | すれ | しよう | して | した |
| `kuru`: くる / 来る ("venir") | こ | き | くる | くれ | こよう | きて | きた |
| `iku`: いく / 行く ("ir") | いか | いき | いく | いけ | いこう | いって | いった |

- The type `suru` applies to every verb formed by a noun plus する (e.g. 勉強する). Only the する part changes.
- For `kuru`, the kanji 来 never changes and only the kana after it does. E.g. kana: こ, き, くる, くれ, こよう, きて, きた. Kanji: 来 (base 1 and 2), 来る, 来れ, 来よう, 来て, 来た.
- For `iku`, the kanji 行 never changes and only the kana after it does (行か, 行き, 行く, 行け, 行こう, 行って, 行った).

### Irregular: ある, いらっしゃる and くださる

These three follow the godan rules of the ending る, with the differences below.

| Type | Base 1 | Base 2 | Base 3 | Base 4 | Base 5 | Base te | Base ta |
|---|---|---|---|---|---|---|---|
| `aru`: ある ("haber, estar") | none | あり | ある | あれ | あろう | あって | あった |
| `irassharu`: いらっしゃる ("ir, venir, estar", honorific) | いらっしゃら | いらっしゃい | いらっしゃる | いらっしゃれ | いらっしゃろう | いらっしゃって | いらっしゃった |
| `kudasaru`: くださる / 下さる ("dar", honorific) | くださら | ください | くださる | くだされ | くださろう | くださって | くださった |

- `aru` has no base 1. Its negative forms use ない instead (see "Conjugated forms"). ある is written in kana only in the content, so it has no kanji answer.
- `irassharu` and `kudasaru` differ from a regular godan verb in base 2, which ends in い instead of り. Their imperative uses base 2 (いらっしゃい, ください).

## Forms

Each form has an id and a Spanish label, and its rule is kept separate from the others, so it's clear which rule applies when configuring an exercise and what the user is asked for.

### Bases

The 7 bases are forms too. Spanish labels: "Base 1", "Base 2", "Base 3", "Base 4", "Base 5", "Base te" and "Base ta".

### Conjugated forms

Each form is defined by a base and a suffix, and a form can use a different base and suffix for each verb type. Unless noted, the rule is the same for the 8 types.

| Form (Spanish label) | Rule |
|---|---|
| Presente cortés | Base 2 + ます |
| Presente negativo cortés | Base 2 + ません |
| Pasado cortés | Base 2 + ました |
| Pasado negativo cortés | Base 2 + ませんでした |
| Presente | Base 3 |
| Presente negativo | Base 1 + ない. `aru`: ない |
| Pasado | Base ta |
| Pasado negativo | Base 1 + なかった. `aru`: なかった |
| Imperativo | `godan`, `iku`: base 4. `irassharu`, `kudasaru`: base 2. `ichidan`, `suru`: base 1 + ろ. `kuru`: base 1 + い (こい) |
| Petición | Base te |
| Petición cortés | Base te + ください |
| Volitivo | Base 5 |
| Volitivo cortés | Base 2 + ましょう |
| Condicional | Base 4 + ば |
| Potencial | `ichidan`, `kuru`: base 1 + られる. `godan`, `iku`, `irassharu`, `kudasaru`: base 4 + る. `suru`: できる replaces する |
| Pasiva | `ichidan`, `kuru`: base 1 + られる. `godan`, `iku`, `irassharu`, `kudasaru`: base 1 + れる. `suru`: される |
| Causativa | `ichidan`, `kuru`: base 1 + させる. `godan`, `iku`, `irassharu`, `kudasaru`: base 1 + せる. `suru`: させる |

### Forms that don't apply to a verb

- Some forms don't exist for some verb types. Those verb and form pairs are never asked.
- The rule: a form is left out when it doesn't exist, or when it is rare or unnatural for that verb. It's kept for what is useful to learn.
- `aru` doesn't have: Base 1, Base 5, Imperativo, Petición, Petición cortés, Volitivo, Volitivo cortés, Potencial, Pasiva and Causativa (and their variants).
- `irassharu` doesn't have: Base 5, Volitivo, Volitivo cortés, Potencial, Pasiva and Causativa (and their variants).
- `kudasaru` doesn't have: everything `irassharu` doesn't have, plus Petición and Petición cortés (くださって and くださってください aren't natural requests).
- The bases that don't apply stay in the tables above (they are part of the rules) but are never asked.

### Variants of Potencial, Pasiva and Causativa

Each of these creates a new ichidan verb (e.g. 書く becomes 書ける, 書かれる and 書かせる), so it has the same variants as any ichidan verb, each one a separate form. The variant applies the matching rule of the table above to the new verb. E.g. for 書く:

| Form (Spanish label) | Rule | Potencial | Pasiva | Causativa |
|---|---|---|---|---|
| Potencial / Pasiva / Causativa | The derived verb | 書ける | 書かれる | 書かせる |
| ... negativo / negativa | Derived verb + base 1 + ない | 書けない | 書かれない | 書かせない |
| ... pasado / pasada | Derived verb + base ta | 書けた | 書かれた | 書かせた |
| ... pasado negativo / pasada negativa | Derived verb + base 1 + なかった | 書けなかった | 書かれなかった | 書かせなかった |
| ... cortés | Derived verb + base 2 + ます | 書けます | 書かれます | 書かせます |
| ... negativo cortés / negativa cortés | Derived verb + base 2 + ません | 書けません | 書かれません | 書かせません |
| ... pasado cortés / pasada cortés | Derived verb + base 2 + ました | 書けました | 書かれました | 書かせました |
| ... pasado negativo cortés / pasada negativa cortés | Derived verb + base 2 + ませんでした | 書けませんでした | 書かれませんでした | 書かせませんでした |

- Spanish labels follow the gender of the name: "Potencial negativo", "Pasiva negativa", "Causativa pasada negativa cortés"...
- The first row is the form without a variant.

### Adding forms

- The bases and the forms are content that can be extended: adding a new form means adding its definition (id, Spanish label and a rule per verb type), not changing the exercise.
- A form keeps its own definition even if two forms end up with the same rule, so the rule applied is always visible when configuring an exercise.

## Verb sets

- Verb sets are new content, similar to the word sets of the Course (`wordSets.ts`): small hand-picked lists that define their own verbs.
- Each verb has: an id, the Spanish meaning, the kana, the kanji (optional) and the type of verb (`ichidan`, `godan`, `suru`, `kuru`, `iku`, `aru`, `irassharu` or `kudasaru`). The type is required, because it decides which rules are applied.
- Verb ids are unique across the words of the Vocabulary section, all word sets and all verb sets (D29).

## Calculating the correct answer

- The correct answer for a verb and a form is calculated by applying the rules to the verb. Answers are never stored.
- The answer is calculated twice, in kana and in kanji. The kanji answer exists only if the verb has kanji.
  - E.g. for 歩く (あるく) in "Presente negativo": 歩かない and あるかない.

## For Course section

- A new Course entry type `grammar-verbs`, shown as "Conjugar verbos", starts the exercise.
- Each entry of this type is configured by the author with:
  - Which verb sets can be used (one or more).
  - Which forms can be asked (bases and conjugated forms, e.g. "Base 1", "Base 2", "Presente", "Presente negativo").
  - How many questions the session has.
- At the start of the session, the questions are picked randomly:
  - Each question is a pair of a verb and a form, chosen randomly among the allowed ones.
  - The same pair is not asked twice in a session (e.g. "Base 2" of 歩く can't appear twice).
  - Pairs that don't exist (see "Forms that don't apply to a verb") are never picked.
  - If the number of questions is higher than the number of possible pairs, the session has fewer questions (as many as pairs).
- At the top of the screen, a back navigation button to return to the Course, and the progress of the session, like in the other exercises.
- Each question shows:
  - A text asking for the answer, with the Spanish meaning of the verb in parentheses: "Usando kanji o kana, escribe 歩く (caminar) en Base ta:" or "Usando kanji o kana, escribe 歩く (caminar) en Presente negativo:". The verb is shown in its dictionary form: kanji if available, otherwise kana.
  - Below the text, a text input to write the answer with the keyboard.
  - Below the input, a button to check the answer.
  - Empty answers are allowed and count as incorrect.
- After checking the answer:
  - The input is replaced by the correct answer in kanji (if the verb has kanji), with the kanji bigger so the characters are readable. Below it, the correct answer in kana. If the verb has no kanji, only the kana is shown, bigger.
  - Below the answer, the result text: "¡Correcto!" or "¡Fallaste!".
  - If the answer was incorrect, below the result text: "Tu respuesta fue: <user-response>", so the user can compare. If the answer was empty, show "¡No respondiste nada!" instead.
  - Below all of that, a button "Siguiente verbo".
- Clicking "Siguiente verbo" shows the next question. On the last question, the button reads "Terminar" instead.
- Finishing the session marks the Course entry as completed and returns to the Course list.
- The exercise doesn't change the learned state of any word.
- No need to worry about warnings when navigating back.

## Checking the answer

- Spaces at the start and at the end of the user's answer are ignored.
- The answer is correct if it is equal to the correct answer in kana or to the correct answer in kanji.
- Comparing happens against the calculated answers only. No other spellings are accepted.
