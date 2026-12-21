# Scope

Explaining the behavior of the Course section.

# Background

The app will have three sections: Grammar, Vocabulary and Course. This defines how the content will be rendered for Course.

# Implementation details

- The UI will show a list of buttons, one per Course entry.
- Each button will show the title of the entry.
- The entries can mix different types of content: `grammar-lesson`, `vocabulary-study` and `vocabulary-practice`:
    - Grammar lesson will render a markdown file when clicked. At the bottom of the rendered markdown, a "Complete" button. As of now, this button only redirects back to the Course list. At the top of the rendered markdown, a back button to return to the list.
    - Vocabulary study will do nothing yet, just rendering the button.
    - Vocabulary practice will do nothing yet, just rendering the button.
- Each button will have a checkbox next to it to mark the entry as completed or not. Below the checkbox, a small text that reads "Completed"/"Not completed" based on the checkbox state. Default to "Not completed" (unchecked).