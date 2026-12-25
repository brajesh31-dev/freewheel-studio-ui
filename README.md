<div align="center">

# Freewheel Studio UI

**Make every turn count.**

A distinctive cycling-workshop component collection with original artwork, useful browser state and native controls.

[![Component checks](https://github.com/brajesh31-dev/freewheel-studio-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/freewheel-studio-ui/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/brajesh31-dev/freewheel-studio-ui/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/freewheel-studio-ui/actions/workflows/pages.yml)

[Interactive gallery](https://brajesh31-dev.github.io/freewheel-studio-ui/) · [Catalogue](docs/CATALOG.md) · [Roadmap](docs/ROADMAP.md) · [MIT](LICENSE)

</div>

![Original modern bicycle workshop with cobalt stand and silver hardware](gallery-art/workshop.webp)

## The collection

Freewheel translates the physical vocabulary of a bicycle workshop into accessible, functional web components: cockpit controls, gearing calculators, workshop queues, route planning forms, ride logs, archives, stock management, events and exports. The plan is **298** independently useful components. The gallery is progressively built and paginated so that only the visible components are mounted; every component has its own independent full preview and package.

This is an illustrative UI component library, not a bicycle safety, service, fit, route navigation or health recommendation product. No live sensor data, remote purchase, location tracking, or physical adjustment is performed.

## Design

Cool enamel white, midnight cobalt, brushed steel, tyre black and a restrained safety yellow cue. Art is independently generated for each component and used as real layered mechanisms, not static screenshots. State is the single source of truth. Native inputs support keyboard and forms; CSS follows values and reversible transitions respect reduced motion.

## Contents

- [Complete roadmap](docs/ROADMAP.md)
- [Catalogue](docs/CATALOG.md)
- [Choreography](docs/CHOREOGRAPHY.md)
- [Installation](docs/INSTALL.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Security](SECURITY.md)

## Quick start

Each root component folder includes a JavaScript module, CSS, original artwork, HTML demo and individual package manifest.

    <script type="module" src="./cadence-gauge/cadence-gauge.js"></script>
    <freewheel-cadence-gauge name="cadence"></freewheel-cadence-gauge>

## Verification

Static source and asset checks, real interaction and FormData tests on desktop and mobile with reduced motion, standalone route checks and byte-matching offline package installs. GitHub Actions deploys Pages and publishes only to GitHub Packages once the final release is verified.
