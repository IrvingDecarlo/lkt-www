# Decision: Overlap the mission with the fading intro

- Date: 2026-12-05
- Status: accepted
- Decided for the intro-overlap fix

## Context

The intro is a sticky first viewport inside a stage that is twice that tall. The mission was meant to be pulled up by one viewport so it would rise under the fading intro.

`--intro-travel` was set on the stage only. The mission is a sibling, so it still inherited `0px` and the margin stayed `0`. After the intro faded there was a blank viewport of night sky before the mission. Multiplying `max(100vh, 620px)` by a number is also dropped at computed-value time, so a negative product is not a safe way to write the pull.

## Decision

Set `--intro-travel` on `:root` when motion is allowed, and pull the mission with `margin-top: calc(0px - var(--intro-travel))`. Reduced motion leaves the travel at `0px`, so that mode keeps a normal flow and the 300ms opacity cross-fade.

The footer mark is `lunakyte-logo-icon-white.svg`, loaded as an image with empty alt text. The source file's `<style>` block was replaced with `fill="#ffffff"` on the path, so painting the mark does not depend on an internal stylesheet.

On a phone the wordmark is anchored in the lower third, so the rising mission ran through it while the intro was still about half visible. Below 760px the wordmark and scroll cue finish fading at 28% of the intro travel, and the mission paints above the intro. The sky and moon keep the full fade. Desktop stacking and timing are unchanged. Reduced motion does not get this fade.
