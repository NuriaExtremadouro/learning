# Scope

Explaining what the app's content needs so it can be decided a shape that will cover those requirements.

# Background

The app will have three sections: Grammar, Vocabulary and Course. Each section will have its own folder to add content to it. Then, the app will render the content in the UI depending on what content is available in each folder. As the user studies, the app will store which vocabulary words are learned and which Course entries are completed. Grammar topics have no learned state (they are a reference); grammar progress is tracked through Course entries.

# Implementation details

## Grammar content

- Each grammar content needs a title and an associated markdown file with the explanation, in Spanish. English versions (title and markdown) are optional and won't be written for now, but the structure must allow adding them later without restructuring.
- The grammar explanations and examples will be written in separate markdown files, one per language.
- It should be possible to group grammar topics by Japanese level (N5, N4, etc.).
- It should be possible to decide the order in which these grammar topics will be presented in the UI later (e.g. present tense before past tense).
- The grammar content will eventually also have exercises with a sentence in English, the same sentence in Spanish, the same sentence in Japanese kana and the same sentence in Japanese kanji. It will also be necessary to identify to which grammar topic the exercises correspond. Not necessary for V1, just to keep in mind for scaffolding.

## Vocabulary content

- It should be possible to group vocabulary by Japanese level (N5, N4, etc.).
- It should be possible to group vocabulary by tags (verbs, i-adj, etc.). The same word can have multiple tags.
- Each word needs to be written in Spanish, Japanese kana and Japanese kanji. English is optional and won't be written for now, but the structure must allow adding it later. Kanji is optional: words written only in kana have no kanji.
- Vocabulary groups are usually large (tens of words) and meant for users who want to learn many words.

## Course content

- It will mix the types of content used for Grammar and Vocabulary.
- Course vocabulary is hand-picked: small sets (e.g. about 10 words) chosen to be used together with the grammar lessons and exercises of that Course entry. They are not the same as the large Vocabulary groups, and they define their own words (they don't reference words from the Vocabulary section).
- It should be possible to define a learning roadmap that mixes different types of content. E.g. vocabulary, vocabulary practice (same as vocabulary, just different UI), grammar lesson (markdown), grammar practice (same as the future grammar exercises).