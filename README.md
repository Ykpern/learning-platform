# Learning Quiz Platform

[![Tests](https://github.com/Ykpern/learning-platform/actions/workflows/tests.yml/badge.svg)](https://github.com/Ykpern/learning-platform/actions/workflows/tests.yml)

A quiz result is more actionable when incorrect answers produce a review queue. This browser exercise uses a short fixed question bank and a transparent practice schedule.

## How it works

The quiz engine displays questions and calculates correctness. Its report provides score, unanswered items and topic review. The mastery tracker maps correct and incorrect choices to short demonstration review intervals and records which question IDs still need practice.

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

## Getting started

**Requirements:** Node.js 22 and a modern browser. The repository has no third-party package installation step.

```sh
git clone https://github.com/Ykpern/learning-platform.git
cd learning-platform
```

Start the local preview server:

```sh
node preview_server.js 8000
```

Visit <http://127.0.0.1:8000>. Use the application controls or sample data as appropriate, select **Generate report** in the reporting panel and export the report as JSON. Generate a second report to inspect field-level changes.

The reporting function can also run directly against the fixture without a browser:

```sh
node -e "const {analyze}=require('./learning_report.js'); console.log(JSON.stringify(analyze(require('./examples/scenario.json')),null,2))"
```

## Input and sample results

`answers` is an array of zero-based choice indices corresponding to the fixed question order.

| Field | Shape in the fixture |
| --- | --- |
| `answers` | array (3 items; integer) |

The shipped input in `examples/scenario.json` is reproduced below.

```json
{
  "answers": [
    1,
    2,
    0
  ]
}
```

### What to look for in the report

The values below come from an actual local run of the shipped fixture. Arrays and long objects are summarized where necessary; the full command output contains every field. Timings, random IDs or platform-dependent measurements can vary.

| Result field | Meaning | Sample result |
| --- | --- | --- |
| `score` | Correct-answer count | `2` |
| `engineeringAnalysis.mastered` | Questions labelled mastered by the demo | `2` |
| `engineeringAnalysis.practiceQueue` | Question IDs for practice | `[2]` |

The `engineeringAnalysis` section comes from `mastery_tracker.js`. It uses the assumptions described in the implementation notes above.

### Experiment

Complete the quiz with a mix of correct and incorrect answers, then inspect the resulting practice queue.

## Repository map

| File or directory | Responsibility |
| --- | --- |
| [`quiz_engine.js`](quiz_engine.js) | Score fixed question bank. |
| [`learning_report.js`](learning_report.js) | Parse the current scenario and assemble the primary and independent reports. |
| [`mastery_tracker.js`](mastery_tracker.js) | Build practice queue. |
| [`examples/scenario.json`](examples/scenario.json) | Reproducible input used by the report and tests. |
| `index.html` / `style.css` | Browser interface and responsive styling. |
| `report_history.js` | Bounded in-memory report snapshots and field-level diff. |
| `preview_server.js` | Loopback preview with a static asset allowlist and health endpoint. |
| `test_*` | Standalone core tests plus scenario, analysis and integration verification. |
| `.github/workflows/tests.yml` | CI commands for the repository. |

## Preview and report history

The preview server binds to loopback and serves a fixed set of application files. `GET /api/health` provides a simple local health response. The application runs in the browser, where the reporter keeps a bounded history of up to ten snapshots in memory and computes added, removed or changed fields (including numeric deltas). The history is discarded on page reload.

## Tests

The scenario and `mastery_tracker.js` tests check sample-specific behavior, the merged report and preservation of the input. The report-controller test uses a minimal DOM adapter, while the preview-server test makes real loopback HTTP requests. Report-history tests verify snapshots and field differences.

A regression check from [`test_mastery_tracker.js`](test_mastery_tracker.js) pins the following sample expectations (excerpt):

```javascript
assert.equal(result.outcomes.length,3);
assert.equal(result.mastered,2);
```

Run the same standalone test scripts configured in GitHub Actions:

```sh
node test_quiz_engine.js
node test_learning_report.js
node test_ui.js
node test_mastery_tracker.js
node test_preview_server.js
node test_report_history.js
```

## Scope and trade-offs

This is a small local learning exercise rather than a learning management system or validated spaced-repetition model.
