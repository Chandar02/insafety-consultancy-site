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
        <span>Type of site</span>
        <select value={site} onChange={(e) => changeSite(e.target.value)}>
          <option value="process">Process site (chemicals made, processed or used)</option>
          <option value="storage">Isolated storage (not attached to a process on the same site)</option>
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
            <span>Chemical or class {i + 1}</span>
            <select value={row.key} onChange={(e) => setRow(i, { key: e.target.value })}>
              <option value="">Choose</option>
              <optgroup label="Not named in the Schedule: pick its class">
                {classes.map(([n]) => <option key={n}>{n}</option>)}
              </optgroup>
              <optgroup label="Named chemicals">
                {[...named].sort(byName).map(([n]) => <option key={n}>{n}</option>)}
              </optgroup>
            </select>
          </label>
          <label className={styles.field}>
            <span>Most you could hold (tonnes)</span>
            <input type="number" min="0" step="any" inputMode="decimal" value={row.qty} onChange={(e) => setRow(i, { qty: e.target.value })} />
          </label>
        </div>
      ))}
      {rows.length < 5 && (
        <button type="button" className={styles.addRow} onClick={() => setRows([...rows, emptyRow])}>Add another chemical</button>
      )}
      <p className={styles.hint}>A named chemical goes under its name, not its class. Add up everything in the same class. 1,000 kg is 1 tonne; for liquids, convert litres using the density on the SDS.</p>

      <div className={styles.result} aria-live="polite">
        {results.length === 0 && <p>Choose a chemical and enter a quantity to see the result.</p>}
        {results.length > 0 && (
          <>
            <p><strong>
              {top === 4 && "Column 4 reached. The Rule 10 safety report and safety audit appear to apply."}
              {top === 3 && "Column 3 reached, column 4 not. MSIHC duties such as site notification and the on-site plan appear to apply. These figures don’t trigger the Rule 10 audit."}
              {top === 0 && "Below the column 3 figures. That doesn’t mean you have no duties, or that no audit applies."}
            </strong></p>
            <ul>
              {results.map((r) => (
                <li key={r.key}>
                  {r.key}: you entered {fmt(r.q)}. Column 3 is {fmt(r.c3)}; {r.c4 === null ? "no column 4 figure is listed" : `column 4 is ${fmt(r.c4)}`}.
                </li>
              ))}
            </ul>
            {site === "process" && <p>Rule 4, safety data sheets and labels can apply at any quantity of a Schedule 1 chemical.</p>}
            {maha && <p>Maharashtra factories also have the 2003 Rules, with their own table, and the Safety Audit Rules, 2014. The audit rules cover factories handling hazardous, toxic, explosive or highly inflammable chemicals, whatever the quantity, and those with more than 50 workers.</p>}
            {vhfGap && <p className={styles.warn}>Check with DISH before you decide a safety report or audit isn’t needed. The Maharashtra text I read puts the higher tier for very highly flammable liquids at 1,000 tonnes, not 10,000.</p>}
          </>
        )}
      </div>
      <p className={styles.hint}>This is a screening aid and not a legal determination. It compares each line on its own. Nothing you type is saved or sent.</p>
    </div>
  );
}
