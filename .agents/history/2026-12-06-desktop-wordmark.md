# Decision: Fade the desktop wordmark before the mission text

- Date: 2026-12-06
- Status: accepted
- Decided for the desktop wordmark polish

## Context

On widths above the phone breakpoint the wordmark is centered. Between about 300px and 600px of scroll, "Our mission" and the quote rose through that still-fading title, and both were hard to read. Phones already finish the title at 28% of the intro travel and paint the mission above the intro.

## Decision

Wide screens finish the wordmark and scroll cue at 40% of the intro travel, which is before the mission text reaches the centered title. The mission panel is stacked above the intro at every width, so its gradient covers anything still in that spot. The sky and moon keep fading across the whole viewport, and the mission is still pulled up by one viewport, so there is no blank gap. Reduced motion does not set the travel or this fade.
