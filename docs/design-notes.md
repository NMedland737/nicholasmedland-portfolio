# Pocket Guide design notes

The quickest way to judge an update is to look at it beside the shuffler, the shooting gallery and the printer. Those three cards cover a short build, a longer team project and a two-piece gallery.

## What should stand out

Keep the real prototypes up front. The two photos on the mat are shortcuts to projects, the yellow controls start an action, and the list of tools is plain text. Keep the team credits and original model sources with the work they belong to.

[Jeremy Blum’s portfolio](https://www.jeremyblum.com/portfolio/) uses filters and short descriptions to make years of engineering work browsable. [Ben Hencke’s Synthia](https://www.bhencke.com/synthia) shows an interactive build through photos of both the installation and its controls. [Josh Comeau’s interactive guide](https://www.joshwcomeau.com/css/interactive-guide-to-flexbox/) puts a working example next to the thing it explains. For this site, that means a real demo or draggable model in the card, then a gallery for closer inspection.

## Editing a card

Lead with what the project does. Keep one specific detail in the visible paragraph, such as what the ticket sound reminds Nicholas of, or how you can tell who hit a target. Long build steps go in a section with a descriptive title. Keep the problem and its fix together in the next two rows. This applies [Nielsen Norman Group’s guidance on progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/).

Avoid wrapping every skill in a badge or adding a numbered heading to every block. Repeated stock choices can give unrelated sites the same feel, as [Anthropic’s design write-up](https://claude.com/resources/articles/improving-frontend-design-through-skills) and [The New Yorker’s interviews with designers](https://www.newyorker.com/culture/infinite-scroll/the-ai-design-aesthetic-thats-taking-over-the-internet) describe. These patterns are design cues, not proof of who made a site.

## Colour and legibility

The colour variables live at the top of `app/globals.css`. Deep greens pick up the cutting mat, warm yellow echoes the gold trophy and the tape, and light paper leaves room for the photos. Keep the largest surfaces low in saturation. Use brighter yellow sparingly where you want someone to act. See [hue, value and saturation](https://www.interaction-design.org/literature/topics/color-theory) and [USWDS on assigning colours to roles](https://designsystem.digital.gov/design-tokens/color/overview/).

The primary button pairs `#153c3b` with `#ffcf62` (8.24:1). The softer body text on the cards pairs `#425c58` with `#fffef6` (7.15:1). Check new text colours against the [WCAG contrast thresholds](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) in every state. Keep the underline for the selected filter so colour is never the only cue.

## Quick review

- Try the photo links with a different project category selected. Make sure the right card appears.
- Check the crop of the large trophy and the venue shot. Both should still show the top of the trophy.
- Open a gallery and a full-size photo. Escape should return to the thumbnail. Escape again should return to the gallery button. See the [W3C dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
- Check phone, portrait tablet and laptop widths. Make sure the gallery, video controls and 3D model fit. Open the longer paragraphs to check that nothing gets cut off.
