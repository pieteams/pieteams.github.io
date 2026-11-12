---
description: "Who runs PieTeams, how the projects are organised, and the principles behind our open-source knowledge, master data and PLM work."
---

# About PieTeams

PieTeams is an independent open-source team. We design and publish software for knowledge management, master data and product lifecycle management.

The organisation lives on GitHub at [github.com/pieteams](https://github.com/pieteams). This website is the shared home for the projects, their documentation and the ideas behind them.

## Why we exist

Organisations generate more documents, records and product data than ever, yet most of that information remains trapped in folders, spreadsheets and proprietary systems. The result is familiar:

- people cannot find the document they know exists
- two departments maintain different versions of the same customer record
- an AI assistant retrieves plausible text but cannot show where it came from
- a small manufacturer gives up on PLM because the suite costs more than the product line

Our projects attack these problems with small, explicit systems. We prefer plain files and documented interfaces over opaque platforms. We prefer software that a competent team can run and inspect over software that must be trusted blindly.

## Principles

### 1. Explicit knowledge

PieKBS stores knowledge as Markdown. PieMDM stores master data in relational tables with versioned definitions. PiePLM writes its design down before writing code. In each case, the important information is visible and reviewable.

### 2. Boring technology

Go, SQLite, MySQL, PostgreSQL, HTTP and Markdown are well understood. They are easy to hire for, easy to operate and unlikely to disappear. We use AI where it adds value, not as a reason to discard engineering fundamentals.

### 3. Local-first and self-hostable

Our software is designed to run on a laptop, an internal server or a private cloud. A team should not lose access to its own knowledge because a vendor changes its pricing.

### 4. Open source, open discussion

All projects are MIT licensed. Issues, design notes and roadmap discussions happen in public repositories. We review contributions on their technical merits.

## How we work

- Each project has a single maintainer-led roadmap.
- Changes are proposed as pull requests and reviewed before merge.
- Documentation is part of the change, not an afterthought.
- Releases are tagged and published with build artifacts where applicable.

## Independence and funding

PieTeams is not affiliated with any vendor whose products appear in our documentation. This website displays advertising through Google AdSense to support hosting and maintenance. Advertising does not influence project documentation, comparisons or recommendations.

## Editorial policy

Our comparison pages describe third-party products using publicly available information. We aim to be accurate and fair. If you believe a statement is outdated or incorrect, open an issue in the relevant repository; corrections are welcome and will be reviewed.

## Contact

The fastest way to reach us is through GitHub issues. See the [contact page](/contact). For information about data handling and advertising, read the [privacy policy](/privacy).
