# Scope

Describing the behavior of the Study mode for learning vocabulary.

# Background

Both the Vocabulary and Course sections require learning vocabulary. The UI must look the same for both cases, only changing the words that will be studied.

# Implementation details

## For Vocabulary section

- When the Study button is pressed at the bottom of a vocabulary group, start the study.
- The words in the group will be randomized for the study session.
- Each word is studied as a card that can be flipped.
- The front of the card shows the Spanish meaning.
- At the bottom of the card's front, a button to flip it.
- When the card is flipped, show the Spanish meaning. Below it, the Japanese translation in kanji and kana. Make the kanji bigger so the strokes are readable. If the word has no kanji, make the kana bigger instead.
- At the bottom of the card's back, a button to mark it as "Learned" and another to mark it as "Needs study". Clicking the "Learned" button is equivalent to marking it as checked in the vocabulary group's list. Clicking "Needs study" leaves the word unchecked (or unchecks it, if it was learned). Both buttons then move to the next card; on the last card they end the session.
- Below the card, visible before and after it's flipped, a "Skip" button to show the next card.
- When reaching the final card, the "Skip" button becomes a "Finish" button that takes the user back to the vocabulary group.
- Above the card, a back navigation button to leave the Study session.
- No need to worry about storing the word learned state in a DB yet.
- No need to worry about warnings when skipping a word or navigating back to the group list.

## For Course section

- The behaviour will be the same as the Vocabulary section. Only the words used for the randomization change. And the navigation (it navigates back to the Course page, not to a vocabulary list).
- The back of the card has no "Learned" / "Needs study" buttons: the Course doesn't track which words need more study, and Course sessions never change the learned state of the Vocabulary section.
- The "Skip" button reads "Next" instead ("Finish" on the last card).
- Finishing the session (last card) marks the Course entry as completed and returns to the Course list.
- This "Study mode" will trigger from Course buttons that are of type `vocabulary-study`.