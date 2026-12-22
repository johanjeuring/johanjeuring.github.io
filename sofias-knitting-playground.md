---
title: "Sofia's Knitting Playground"
layout: single
permalink: /sofias-knitting-playground/
classes: wide
author_profile: false
---

<link rel="stylesheet" href="{{ '/assets/css/knitting-playground.css' | relative_url }}">

<div id="knitting-playground">
  <p class="kp-intro">Write a small educational knitting-machine program, check its syntax, and save it as a text file. This first version edits and validates text; it does not yet simulate machine behavior.</p>

  <div class="kp-notice" role="note">
    <strong>Educational syntax only.</strong> These commands are a made-up, simplified format inspired by knitting operations. This is not a STOLL product and does not accept or validate real Sintral programs.
  </div>

  <section class="kp-card" aria-label="Program editor">
    <div class="kp-toolbar">
      <div class="kp-file"><span class="kp-file-icon" aria-hidden="true">{ }</span><span>program.knit</span></div>
      <div class="kp-actions">
        <button type="button" class="kp-button" id="kp-reset">Reset example</button>
        <button type="button" class="kp-button" id="kp-download">Download</button>
        <button type="button" class="kp-button kp-primary" id="kp-check">Check syntax</button>
      </div>
    </div>

    <div class="kp-editor">
      <div class="kp-gutter" id="kp-gutter" aria-hidden="true"></div>
      <textarea id="kp-source" aria-label="Knitting program source code" spellcheck="false" wrap="off"></textarea>
    </div>

    <div class="kp-footer">
      <span id="kp-line-count">0 lines</span>
      <span>Commands are case-insensitive · Comments begin with <code>;</code> or <code>#</code></span>
    </div>
    <div id="kp-result" class="kp-result" role="status" aria-live="polite" hidden=""></div>
  </section>

  <div class="kp-help-grid">
    <section class="kp-help-card">
      <h2>Commands in this draft</h2>
      <p><code>CAST_ON first last</code><br><code>KNIT|TUCK|MISS bed first last CARRIER n</code><br><code>TRANSFER bed needle bed needle</code><br><code>RACK n</code> · <code>END</code></p>
    </section>
    <section class="kp-help-card">
      <h2>Example rules</h2>
      <p>Use <code>FRONT</code> or <code>BACK</code> for a bed, whole numbers for needle positions and carrier IDs, and one command per line. This draft checks command shape only; it does not check machine physics.</p>
    </section>
  </div>
</div>

<script src="{{ '/assets/js/knitting-playground.js' | relative_url }}?v=3" defer></script>
