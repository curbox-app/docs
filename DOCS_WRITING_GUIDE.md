# Curbox docs writing guide

This guide tells you how to write a page for the Curbox docs. Follow it for every new page and every change.

The readers are people who are not technical. Many readers do not speak English as a first language. Thus, all pages use **ASD-STE100 Simplified Technical English** (STE). STE uses short sentences and a small set of words, each with one meaning.

---

## 1. Writing rules (ASD-STE100)

### Sentences

- Write procedures (steps) in the imperative: "Tap **Save**." Not "You can tap Save."
- Write one instruction in each step. If a step has two actions that always go together, use "Then": "Tap **Name**. Then type a name."
- Keep a sentence in a procedure to **20 words or fewer**.
- Keep a descriptive sentence to **25 words or fewer**.
- Keep a paragraph to **6 sentences or fewer**. 1 to 3 sentences is better.
- Use the active voice: "Curbox blocks the app." Not "The app is blocked by Curbox."
- Use the simple present tense.
- Keep "a", "an" and "the".
- Do not use contractions: write "do not", not "don't".
- Do not use "-ing" words, except in names from the app (for example, **Scheduled Notifications**).
- Do not use idioms, jokes or "please".
- Do not use "should", "may" or "might". Use "must" for a rule and "can" for a possibility.
- Keep noun groups to 3 words or fewer. Write "the time limit of the group", not "group usage time limit setting".
- Use vertical lists for 3 or more items.

### Warnings and cautions

- Put a warning or a caution **before** the step that it is for.
- Start with a command. Then give the reason: "Do not lose your code. You need it to get in."
- Use `<Aside type="caution">` for a risk to the user's setup. Use `<Aside type="danger">` for a risk of data loss or of being locked out.

### One word, one meaning

Use only these words for actions. The page [Words in this guide](src/content/docs/getting-started/words.mdx) explains them to readers.

| Use | For | Do not use |
| --- | --- | --- |
| **tap** | a touch on a button, link or item | click, press, hit, choose |
| **touch and hold** | a long touch | long press, long-tap |
| **turn on**, **turn off** | a switch | enable, disable, toggle, flip |
| **select** | one option from a list, chips or radio buttons | choose, pick, check |
| **type** | text with the keyboard | enter, input, write (except "write a reason") |
| **open** | an app, a screen or a section | launch, go into |

Use the same name for a thing on every page. For example, a "group" is always a group. It is not a "rule set" on one page and a "block" on the next.

### Names from the app

- Write each label exactly as the app shows it, in **bold**: **Usage Limit during active hours**.
- Keep the capital letters of the app, also when they look strange.
- Do not put app labels in quotation marks.
- Write the 4 tabs as **Usage**, **Focus**, **Reducers** and **Info**.

---

## 2. A page

Every page is an `.mdx` file in `src/content/docs/<section>/`.

```mdx
---
title: Block apps
description: Block apps at set times, or after a daily time limit.
sidebar:
  order: 2
---

import { Aside, Steps } from '@astrojs/starlight/components';
import Screen from '../../../components/Screen.astro';
import Where from '../../../components/Where.astro';

One short paragraph that tells what the feature does.

<Where path="Reducers > Apps and Websites" />

## Do the main task

<Steps>

1. Tap **Reducers**.

2. Tap **Apps and Websites**.

</Steps>
```

| Field | What to write |
| --- | --- |
| `title` | Sentence case. Name the task or the feature, as a reader would search for it. |
| `description` | One or two short sentences. It shows below the title, in search results and in link previews. |
| `sidebar.order` | The position in the sidebar group. |

Add a new page to the `sidebar` list in `astro.config.mjs`. The page does not show in the sidebar until you add it there.

### Page order

1. One paragraph: what the feature does, and why a person uses it.
2. `<Where>`: where to find it.
3. The main task, as steps, with a picture.
4. Other tasks, from common to rare.
5. Problems, or links to related pages.

### Headings

- Use `##` and `###` only. The page title is the only `#`.
- Write a heading as a task when you can: "Turn off a group", not "Disabling groups".
- Keep a heading short.

### Links

- Use relative links that end with `/`. From `reducers/app-pause.mdx`:
  - Same section: `[Block websites](../keyword-blocker/)`
  - Other section: `[Focus mode](../../focus/focus-mode/)`
  - A heading: `[Supported browsers](../keyword-blocker/#supported-browsers)`
- Do not write the domain or `/docs/` in an internal link.
- Write the link text as the name of the page. Do not write "click here".

**Do not change or remove these addresses. The Curbox app opens them:**
`focus/focus-mode`, `reducers/app-pause`, `reducers/auto-dnd`, `reducers/grayscale`, `reducers/hide-ui-elements`, `reducers/mindful-messages`, `reducers/overview`, `reducers/settings-change-delay`, `reducers/tamper-protection`, `reducers/video-counter`, `usage/usage-stats`, and the home page.

---

## 3. Components

### `<Screen>`: a picture of the app

Shows a screenshot in a phone frame. With `marks`, it adds numbered labels on the picture and a list of the labels next to it.

```mdx
<Screen
  name="apps-websites-create"
  alt="The Create App Group screen with all its options."
  caption="Optional text below the picture."
  marks={[
    { x: 4, y: 27.8, w: 92, h: 5.6, label: 'Select Apps', note: 'The apps to block.' },
    { x: 50, y: 84, label: 'A dot', note: 'Without w and h, the mark is a dot.' },
  ]}
/>
```

| Prop | What it does |
| --- | --- |
| `name` | The file name in `src/assets/screens/`, without `.png`. |
| `alt` | Says what the picture shows, for people who cannot see it. Required. |
| `caption` | Optional text below the picture. |
| `marks` | Optional labels. `x`, `y`, `w` and `h` are percent of the picture width and height. A mark with `w` and `h` is a box. A mark without them is a dot. |
| `size` | `"sm"` for a small picture in a `<Flow>` row. |
| `frame` | `"card"` for a cropped picture with no phone frame. |
| `start` | The number of the first mark. Use it when a second picture continues the list of the first. |

Rules for marks:

- Use a **box** around a button, a switch or an icon. A dot on top of a small item hides it.
- Use a dot only in an open area.
- Keep marks to 7 or fewer on one picture.
- Use the exact app label as the `label`. Put the explanation in `note`.

To find the coordinates, put a grid on the picture. A grid with lines at each 5% is easiest.

### `<Flow>`: pictures in a row

```mdx
<Flow label="The setup screens, in order">
  <Screen size="sm" name="setup-terms" alt="..." caption="1. Read the terms." />
  <Screen size="sm" name="setup-welcome" alt="..." caption="2. Tap the button." />
</Flow>
```

On a phone, the row scrolls sideways.

### `<Where>`: the path to a feature

```mdx
<Where path="Reducers > Advanced > Tamper protection" />
```

Write each tap with the exact app label. Put ` > ` between the taps. A first tap that is one of the 4 tabs gets a colored dot.

### Starlight components

| Component | Use it for |
| --- | --- |
| `<Steps>` | A numbered procedure. Put a blank line between steps. |
| `<Aside type="note">` | Extra information. |
| `<Aside type="tip">` | A better way to do something. |
| `<Aside type="caution">` | A risk to the setup. Put it before the step. |
| `<Aside type="danger">` | A risk of data loss or of being locked out. |
| `<Tabs>` and `<TabItem>` | Two different ways to do the same task. |

Inside `<Steps>`, indent a picture or a sub-list by 3 spaces, so that it stays in the step.

---

## 4. Screenshots

- Save new pictures in `src/assets/screens/` as PNG, 720 pixels wide.
- Use a dark phone with the status bar at 9:30, full battery and no notifications. On an Android emulator, use demo mode:
  `adb shell settings put global sysui_demo_allowed 1`, then
  `adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0930`.
- Use example data that looks real, such as Instagram and YouTube. Do not show personal data.
- Use the release build of Curbox. A debug build shows the name "Debug Curbox". Edit the picture if the name shows.
- Astro makes small WebP files from the PNG files when it builds the site.

---

## 5. Check before you publish

- [ ] Each step has one instruction and 20 words or fewer.
- [ ] Each other sentence has 25 words or fewer.
- [ ] No contractions, no "should" or "may", no "-ing" words except app labels.
- [ ] Only the approved action words: tap, touch and hold, turn on, turn off, select, type, open.
- [ ] Each app label is exact and in **bold**.
- [ ] Each warning is before its step.
- [ ] Each picture has an `alt` text.
- [ ] Marks are boxes around small items.
- [ ] New pages are in the sidebar in `astro.config.mjs`.
- [ ] `npm run build` has no errors.
