---
version: alpha
name: <Product name>
description: <one line>
colors:
  light:
    canvas: "#______"
    surface: "#______"
    ink: "#______"
    ink-muted: "#______"
    line: "#______"
    accent: "#______"
    accent-ink: "#______"
    danger: "#______"
    success: "#______"
    warn: "#______"
  dark:
    canvas: "#______"
    surface: "#______"
    ink: "#______"
    ink-muted: "#______"
    line: "#______"
    accent: "#______"
    accent-ink: "#______"
    danger: "#______"
    success: "#______"
    warn: "#______"
typography:
  sans: "<font stack>"
  mono: "<font stack>"
  scale: { page-title: 1.5rem, section: 1.125rem, body: 0.9375rem, meta: 0.75rem }
spacing: { unit: 0.25rem }
rounded: { control: 7px, surface: 12px, pill: 9999px }
---

# DESIGN.md

The design system for <Product>. This file wins over the code: when they differ, the code gets a card. Written in the [DESIGN.md format](https://github.com/google-labs-code/design.md): tokens above are the values, the prose below says how to use them. Filled from the brand intake ([`docs/blueprint/brand-to-design.md`](docs/blueprint/brand-to-design.md)).

## Overview

**Who and where.** <Primary user, device, context of use.>

**Brand position.** <One paragraph from the three words it should feel like, and the three it must never feel like.>

**Principles.** Mobile first. Both themes designed, never one inverted from the other. Touch targets at least 44 by 44 px. Reduced motion respected. WCAG 2.2 AA at minimum.

## Colors

<What each token is for. Contrast pairs that tests check. Colour is never the only signal.>

## Typography

<Scale, weights, sentence case, line length.>

## Layout

<Breakpoints, page widths, grid, checked at 390, 768 and 1280 px, no sideways scroll.>

## Elevation & Depth

<Surfaces from furthest to nearest; shadows or borders.>

## Shapes

<Radii and where each is used.>

## Motion & Micro-interaction

<Durations, easings, reduced-motion fallback.>

## Voice & Content Strategy

<How buttons, errors and empty states are written; languages and formality.>

## Components

<Each component with all its states: rest, hover, focus, active, disabled, pending, invalid, selected.>

## Do's and Don'ts

<Product-specific rules, plus: no centred hero over a card grid, no nested cards, no all-caps labels, no decorative gradients or glows, no fake data.>
