"use client";
import { useState } from "react";
import { processNamed, processClasses, storageNamed, storageClasses } from "./thresholds";
import styles from "./page.module.css";

const emptyRow = { key: "", qty: "" };
const fmt = (t) => (t < 1 ? `${+(t * 1000).toFixed(3)} kg` : `${t.toLocaleString("en-IN")} t`);
const byName = (a, b) => a[0].localeCompare(b[0]);

export default function Checker() {
  const [site, setSite] = useState("process");
  const [maha, setMaha] = useState(true);
  const [rows, setRows] = useState([emptyRow]);

  const named = site === "process" ? processNamed : storageNamed;
  const classes = site === "process" ? processClasses : storageClasses;
  const all = new Map([...classes, ...named].map((r) => [r[0], r]));

  // Same chemical on two lines is added together.
  const totals = new Map();
  rows.forEach(({ key, qty }) => {
    const q = Number(qty);
    if (all.has(key) && q > 0) totals.set(key, (totals.get(key) || 0) + q);
  });
  const results = [...totals].map(([key, q]) => {
    const [, c3, c4] = all.get(key);
    const level = c4 !== null && q >= c4 ? 4 : q >= c3 ? 3 : 0;
    return { key, q, c3, c4, level };
  });
  const top = results.reduce((m, r) => Math.max(m, r.level), 0);
  const vhfGap = maha && results.some((r) => r.key === "Very highly flammable liquids" && r.q > 1000 && r.q < 10000);

  const setRow = (i, patch) => setRows(rows.map((r, n) => (n === i ? { ...r, ...patch } : r)));
  const changeSite = (value) => { setSite(value); setRows([emptyRow]); };

  return (
    <div className={styles.checker}>
      <label className={styles.field}>
        <span>What do you do with the chemicals?</span>
        <select value={site} onChange={(e) => changeSite(e.target.value)}>
          <option value="process">We make, process or use them</option>
          <option value="storage">Only storage, no manufacturing here</option>
        </select>
      </label>
      <label className={styles.field}>
        <span>State</span>
        <select value={maha ? "mh" : "other"} onChange={(e) => setMaha(e.target.value === "mh")}>
          <option value="mh">Maharashtra</option>
          <option value="other">Another State or Union Territory</option>
        </select>
      </label>

      {rows.map((row, i) => (
        <div key={i} className={styles.checkerRow}>
          <label className={styles.field}>
            <span>Chemical {i + 1}</span>
            <select value={row.key} onChange={(e) => setRow(i, { key: e.target.value })}>
              <option value="">Choose</option>
              <optgroup label="Name not in the list? Pick its type">
                {classes.map(([n]) => <option key={n}>{n}</option>)}
              </optgroup>
              <optgroup label="Chemicals by name">
                {[...named].sort(byName).map(([n]) => <option key={n}>{n}</option>)}
              </optgroup>
            </select>
          </label>
          <label className={styles.field}>
            <span>Maximum stock at any time (tonnes)</span>
            <input type="number" min="0" step="any" inputMode="decimal" value={row.qty} onChange={(e) => setRow(i, { qty: e.target.value })} />
          </label>
        </div>
      ))}
      {rows.length < 5 && (
        <button type="button" className={styles.addRow} onClick={() => setRows([...rows, emptyRow])}>Add another chemical</button>
      )}
      <p className={styles.hint}>1,000 kg is 1 tonne. For liquids, litres × density (see the SDS) gives kg. If a chemical is in the list by name, pick its name. If not, add up all of the same type.</p>

      <div className={styles.result} aria-live="polite">
        {results.length === 0 && <p>Choose a chemical and enter the quantity to see the result.</p>}
        {results.length > 0 && (
          <>
            <p><strong>
              {top === 4 && "Strict legal duties apply to you (Level 2)."}
              {top === 3 && "Some legal duties apply to you (Level 1)."}
              {top === 0 && "Your quantities are below Level 1. Some basic duties can still apply."}
            </strong></p>
            {results.map((r) => (
              <p key={r.key}>
                <strong>{r.key}: {fmt(r.q)}. {r.level === 4 ? "Level 2 reached." : r.level === 3 ? "Level 1 reached." : "Below Level 1."}</strong>
                <br />
                Level 1 starts at {fmt(r.c3)}. {r.c4 === null ? "The law gives no Level 2 for this." : `Level 2 starts at ${fmt(r.c4)}.`}
              </p>
            ))}
            <p><strong>What you must do</strong></p>
            <ul>
              {top >= 3 && (
                <>
                  <li>Tell the government authority about your site, before you start.</li>
                  <li>Find the dangers and control them.</li>
                  <li>Make an emergency plan for your site.</li>
                  <li>Practise it (mock drill) every 6 months.</li>
                  <li>Tell people nearby what can go wrong and what to do.</li>
                  <li>Report any major accident.</li>
                </>
              )}
              {top === 4 && (
                <>
                  <li>Send a safety report before you start.</li>
                  <li>Get a safety audit by an outside expert every year.</li>
                </>
              )}
              {top === 0 && (
                <>
                  <li>Keep the safety data sheet (SDS) for each chemical.</li>
                  <li>Label all containers.</li>
                  {site === "process" && <li>Find the dangers and control them.</li>}
                </>
              )}
            </ul>
            {top < 4 && <p><strong>Yearly audit under the central chemical law:</strong> not needed at these quantities.</p>}
            {vhfGap && <p className={styles.warn}>Ask DISH (factory safety department) before you decide you are below Level 2. The Maharashtra copy shows Level 2 for very highly flammable liquids at 1,000 tonnes, not 10,000. This may be a printing mistake.</p>}
            {maha && (
              <>
                <p><strong>Is your site a factory in Maharashtra?</strong> Then you still need safety audits:</p>
                <ul>
                  <li>by your own team, every year</li>
                  <li>by a government-approved auditor, every 2 years (that year, your own audit is not needed)</li>
                </ul>
                <p>Major hazard factories must use a government-approved institution. Maharashtra also has its own limits, which may differ. Not sure? <a href="#contact">Ask us</a>.</p>
              </>
            )}
          </>
        )}
      </div>
      <p className={styles.hint}>This is only a first check, not a legal decision. Each chemical is checked separately. Nothing you type is saved or sent.</p>
    </div>
  );
}
