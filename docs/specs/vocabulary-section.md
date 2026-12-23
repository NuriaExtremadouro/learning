# Scope

Explaining the behavior of the Vocabulary section.

# Background

The app will have three sections: Grammar, Vocabulary and Course. This defines how the content will be rendered for Vocabulary.

# Implementation details

- The UI will show a list of buttons to choose the vocabulary group to study.
- The vocabulary groups will be grouped by Japanese level (N5, N4, etc.). So something like N5 -> Verbs, Animals, etc. / N4 -> Verbs, Animals, etc. The same group can exist in multiple levels, just with different words. It's a two-level grouping.
- Each button will show the title of the group.
- Clicking each button will render the list of words that are part of the selected group.
- Each word in the group will show the Spanish meaning with the Japanese writing below it in smaller print: the kanji, or the kana if the word has no kanji.
- Each word in the group will have a checkbox to mark the word as learned or not. Below the checkbox, a small text that reads "Learned"/"Not learned" based on the checkbox state. Default to "Not learned" (unchecked).
- The word containers aren't interactive. Only the checkbox is, changing the text below it.
- Below the list of words in a group, three buttons that do nothing yet: Study, Write all, Write unlearned (Match all and Match unlearned were added in V2).
- At the top of the list of words in a group, a button to navigate back to the list of vocabulary groups.