# SpecLens · Fault Tolerance User Study

Open [index.html](index.html) directly in a desktop browser. Alternatively run `python3 -m http.server 8000` in the repository root.

| Entry point | Purpose |
| --- | --- |
| [Demo](http://localhost:8000/) | Opens Overview with subspecs and a condition switcher |
| [Without Subspecs](http://localhost:8000/?condition=without) | Fixed control view. Does not load the annotation bundle |
| [With Subspecs](http://localhost:8000/?condition=with) | Fixed treatment view |
| [Original study](legacy.html) | Preserved entry point for the previous implementation |

Use the fixed links for comparisons. This is a static prototype. Changing the URL can change the condition. The demo switcher is for inspection, and there is no participant assignment or remote submission. **Download answers** saves the question ID, current condition and one-based selected option numbers locally. Reloading clears selections.

## Inspecting a question

- Overview uses the original network. No Link Failure uses the same network and limits constraints to normal operation. Each other view removes one core link. Device selection, configuration scroll position, pinned annotations and answers persist between views.
- Select a device to open its configuration or follow a patch header to highlight the original lines. Checking a box never applies a patch, changes a RIB or evaluates an answer.
- Scroll the RIB for additional rows, including local origins. Select a row to trace its advertisements. Each physical link is drawn once. Arrowheads point toward receiving peers. A purple arrow ending at a bar marks a filtered export. A red dashed line with a cross marks a failed link and has no arrows. The Best and Alt labels distinguish selection from advertisement.
- Rows follow the device order defined in the question, with a horizontal separator between devices. Each group includes withdrawals and additions, sorted by numeric prefix and next hop. Replacements show the withdrawn route first.
- Comparisons use the receiving device, prefix, next hop and originating device as the route identity. A different source produces a removal and an addition. Other attribute or selection changes appear in amber. Hover over a changed row for previous values. A struck-through row represents the original network.
- With subspecs, hover over a purple statement or blue field to preview its constraint. Click to pin, then select a scenario in the global intersection to trace the related routes. Drag the heading to move the inspector. Press Escape to clear a pin or trace.

## Example data and limits

**The topology, policy snippets, RIBs, propagation and subspecs are illustrative. They have not been independently verified with Batfish, a router emulator or a vendor implementation.** The original configuration is checked against both requirements in all six network states by the included simplified model. Validate against an independent simulation before using the exercise for research.

[questions/simple/build.py](questions/simple/build.py) defines four core routers with five internal links, three external peers and a single prefix. It uses one eBGP AS per device, implicit sessions named by peer, two fixed origins, community propagation, best-only export and AS-loop suppression. It updates one router at a time in device order until stable. Local preference, AS path length and neighbor AS number determine the winner. R1 and R3 apply `BLOCK_TO_ISP1` and `BLOCK_TO_ISP2` on outbound sessions to their providers. R4 applies a shared outbound `BLOCK_TO_CORE` policy toward R2 and R3. It can still learn from both peers and advertise to C1. AS-loop suppression runs first, so only an otherwise eligible export gets a filter marker. This exercise excludes convergence transients and other BGP tie breakers.

Each annotation varies one field or statement with the remaining configuration fixed. LP constraints sample intervals separated by competing LP values and equality points. Statement constraints also consider reverting an assignment to its default. The export policy ranges over permit and deny. For this example each annotation has at most one distinct nontrivial rule, so intersecting the scenario rules gives that rule or the unrestricted domain. The browser receives precomputed data without an answer key.

## Adding questions

Create `questions/<id>/question.js` and `questions/<id>/subspecs.js`, then open `?question=<id>&condition=with` or `?question=<id>&condition=without`. IDs accept letters, digits, underscores and hyphens. The static scripts are trusted project files. Use the simple bundle as a template or generate the same structure from another simulator.

- `window.question` supplies the title, validation status, requirements, notes, syntax terms, patch strings, SVG viewBox, devices, links and scenarios. Each device supplies a role, ASN, fixed x/y coordinates and an array of configuration lines. Patch headers use `@@ R2 Configuration 3,4 @@` for an inclusive line range.
- `scenarios.normal` is the baseline. Give each single internal link failure a unique key and a `failed` pair. Each snapshot includes directed `filtered` edges and concrete `rows`. A row has a receiver, prefix, path from next hop to origin, LP, AS path, community and best flag. Local routes use an empty path. The diagram is designed for one advertised prefix per exercise.
- `window.subspecs` maps every device to an array of line and field annotations in token order. Provide the one-based line, token, level, list of directed `edges`, explanation, domain, rules keyed by scenario, contributing scenario keys and the intersection in `aggregate`. Devices without annotations use an empty array.

The interface adapts the Repair study's panel and patch styles, syntax renderer, directional SVG links, device navigation and route highlighting. The annotation colors and command/value interaction follow the Verification study. The previous study files remain in place and the original snapshot remains on `main`.

## Rebuild and test

The generated files are checked in. No build is needed to view them.

```sh
python3 questions/simple/build.py
python3 -B -m unittest discover -s tests
node tests/browser.cjs
```

Generation requires Python 3.10 or later. The browser test uses Playwright with Chromium. Set `BROWSER_PATH` to use an installed Chromium-based Edge executable and `SCREENSHOTS` to an existing directory to save rendered views. The tests compare both conditions across all scenarios and check navigation, answer export, annotation behavior, layout, routing consistency and LP boundaries.
