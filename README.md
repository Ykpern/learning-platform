# Learning Quiz Platform

A quiz result is more actionable when incorrect answers produce a review queue. This browser exercise uses a short fixed question bank and a transparent practice schedule.

[![Tests](https://github.com/Ykpern/learning-platform/actions/workflows/tests.yml/badge.svg)](https://github.com/Ykpern/learning-platform/actions/workflows/tests.yml)

## Run the application

**Runtime:** Node.js 22 and a modern browser; no npm installation required.

```sh
git clone https://github.com/Ykpern/learning-platform.git
cd learning-platform
node preview_server.js 8000
```

Open <http://127.0.0.1:8000>, use the application controls and select **Generate report** in the reporting panel. For a direct terminal run of the sample:

```sh
node -e "const {analyze}=require('./learning_report.js'); console.log(JSON.stringify(analyze(require('./examples/scenario.json')),null,2))"
```

## What remains after three answers?

The supplied choices produce two correct answers and one item in the practice queue. The mastery model marks two mastered questions and retains question ID two for further work.

- Correct-answer count: `2` (`score`)
- Questions labelled mastered by the demo: `2` (`engineeringAnalysis.mastered`)
- Question IDs for practice: `[2]` (`engineeringAnalysis.practiceQueue`)

Input from [`examples/scenario.json`](examples/scenario.json):

```json
{
  "answers": [
    1,
    2,
    0
  ]
}
```

`answers` is an array of zero-based choice indices corresponding to the fixed question order.

## Try it yourself

Complete the quiz with a mix of correct and incorrect answers, then inspect the resulting practice queue.

## Feedback needs an item identity

The quiz engine displays questions and calculates correctness. Its report provides score, unanswered items and topic review. The mastery tracker maps correct and incorrect choices to short demonstration review intervals and records which question IDs still need practice.

A total score shows overall performance, while keeping per-question outcomes makes a targeted review possible. The short review intervals are illustrative scheduling rules, not validated learning predictions.

### Question-level practice queue

The mastery tracker inspects each expected answer and gives a simple illustrative review interval, not a validated pedagogical schedule.

```mermaid
flowchart TD
    A["Fixed question bank and submitted answers"] --> B["Select next question"]
    B --> C{"Valid selected response?"}
    C -->|No| D["Label unanswered; practice after one day"]
    C -->|Yes| E{"Choice matches answer key?"}
    E -->|Yes| F["Label mastered; review after three days"]
    E -->|No| G["Label practice; review after one day"]
    D --> H["Store question outcome"]
    F --> H
    G --> H
    H --> I{"Questions remain?"}
    I -->|Yes| B
    I -->|No| J["Count mastered and build practice queue"]
```

## Implementation entry points

- [`quiz_engine.js`](quiz_engine.js) — Score fixed question bank. Code: `score`, `initialize`, `render`.
- [`learning_report.js`](learning_report.js) — Mastery and review report (scenario orchestration). Code: `baseAnalyze`, `analyze`, `readData`.
- [`mastery_tracker.js`](mastery_tracker.js) — Build practice queue. Code: `inspect`.

## Report snapshots

Generate another report after editing a scenario. [`report_history.js`](report_history.js) compares changed, added and removed fields, including numeric deltas. Ten in-memory snapshots maximum; reload clears them. [`preview_server.js`](preview_server.js) serves [`index.html`](index.html), [`style.css`](style.css) and `GET /api/health`.

## What this prototype does not provide

This is a small local learning exercise rather than a learning management system or validated spaced-repetition model.

## Automated checks

Commands in [GitHub Actions](.github/workflows/tests.yml):

```sh
node test_quiz_engine.js
node test_learning_report.js
node test_ui.js
node test_mastery_tracker.js
node test_preview_server.js
node test_report_history.js
```

[`test_mastery_tracker.js`](test_mastery_tracker.js) checks the sample invariants, including:

```javascript
assert.equal(result.outcomes.length,3);
assert.equal(result.mastered,2);
```
