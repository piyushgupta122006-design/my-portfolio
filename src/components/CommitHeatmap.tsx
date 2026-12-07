import { useEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "../data/portfolioData";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsPayload {
  demo: boolean;
  login?: string;
  fetchedAt?: string;
  days: ContributionDay[];
}

const DAY_MS = 86_400_000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const fmtLong = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const fmtShort = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const fmtMonth = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
const plural = (n: number, word: string) => `${n.toLocaleString("en-GB")} ${word}${n === 1 ? "" : "s"}`;

function demoData(): ContributionsPayload {
  const now = new Date();
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const start = new Date(end.getTime() - 364 * DAY_MS);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const days: ContributionDay[] = [];
  for (let t = start.getTime(); t <= end.getTime(); t += DAY_MS) {
    const r = rand();
    const count = r < 0.45 ? 0 : Math.round(r * r * 14);
    days.push({
      date: new Date(t).toISOString().slice(0, 10),
      count,
      level: count === 0 ? 0 : Math.min(4, Math.ceil(count / 3.5)),
    });
  }
  return { demo: true, days };
}

function computeStats(days: ContributionDay[]) {
  let total = 0;
  let active = 0;
  let run = 0;
  let best = 0;
  let peak: ContributionDay | null = null;
  for (const d of days) {
    total += d.count;
    if (d.count > 0) {
      active++;
      run++;
      best = Math.max(best, run);
      if (!peak || d.count > peak.count) peak = d;
    } else {
      run = 0;
    }
  }
  return { total, active, best, peak };
}

const CommitHeatmap = () => {
  const [data, setData] = useState<ContributionsPayload | null>(null);
  const [range, setRange] = useState<"all" | "182" | "90">("all");
  const [isLive, setIsLive] = useState(false);
  const [focusedIdx, setFocusedIdx] = useState<number>(-1);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tipPos, setTipPos] = useState<{ x: number; y: number } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    let active = true;
    fetch("/data/contributions.json", { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        if (!Array.isArray(json.days) || json.days.length === 0) throw new Error("empty");
        setData({ demo: false, ...json });
        setFocusedIdx(json.days.length - 1);
      })
      .catch(() => {
        if (!active) return;
        const fallback = demoData();
        setData(fallback);
        setFocusedIdx(fallback.days.length - 1);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!data || !gridRef.current) return;
    if (scrollerRef.current) {
      scrollerRef.current.scrollLeft = scrollerRef.current.scrollWidth;
    }
    if (!("IntersectionObserver" in window)) {
      setIsLive(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLive(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(gridRef.current);
    return () => io.disconnect();
  }, [data]);

  const { offset, rowsByDow, monthLabels } = useMemo(() => {
    if (!data) return { offset: 0, rowsByDow: Array.from({ length: 7 }, () => []), monthLabels: [] };
    const off = toDate(data.days[0].date).getUTCDay();
    const byDow: Array<Array<{ day: ContributionDay; idx: number; week: number; dow: number }>> =
      Array.from({ length: 7 }, () => []);

    const labels: Array<{ col: number; text: string }> = [];
    let lastMonth = -1;

    data.days.forEach((day, i) => {
      const gridIdx = i + off;
      const week = Math.floor(gridIdx / 7);
      const dow = gridIdx % 7;
      byDow[dow].push({ day, idx: i, week, dow });

      const dt = toDate(day.date);
      if (dt.getUTCMonth() !== lastMonth) {
        lastMonth = dt.getUTCMonth();
        labels.push({ col: week, text: fmtMonth.format(dt) });
      }
    });

    if (labels.length > 1 && labels[1].col - labels[0].col < 3) {
      labels.shift();
    }
    return { offset: off, rowsByDow: byDow, monthLabels: labels };
  }, [data]);

  const { subset, stats, inRangeFn } = useMemo(() => {
    if (!data) {
      return {
        subset: [],
        stats: { total: 0, active: 0, best: 0, peak: null as ContributionDay | null },
        inRangeFn: () => true,
      };
    }
    const lastTime = toDate(data.days[data.days.length - 1].date).getTime();
    const inRange = (d: ContributionDay) =>
      range === "all" || lastTime - toDate(d.date).getTime() < Number(range) * DAY_MS;
    const filtered = data.days.filter(inRange);
    return {
      subset: filtered,
      stats: computeStats(filtered),
      inRangeFn: inRange,
    };
  }, [data, range]);

  const showCellTip = (idx: number) => {
    const cell = cellRefs.current[idx];
    const host = rootRef.current;
    if (!cell || !host) return;
    setHoveredIdx(idx);
    const r = cell.getBoundingClientRect();
    const hr = host.getBoundingClientRect();
    const half = (tipRef.current?.offsetWidth || 160) / 2;
    const x = Math.min(Math.max(r.left + r.width / 2 - hr.left, half + 8), hr.width - half - 8);
    setTipPos({ x, y: r.top - hr.top });
  };

  const hideTip = () => {
    setHoveredIdx(null);
    setTipPos(null);
  };

  const moveTo = (i: number) => {
    if (!data || i < 0 || i >= data.days.length) return;
    setFocusedIdx(i);
    cellRefs.current[i]?.focus({ preventScroll: false });
    showCellTip(i);
  };

  const onGridKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const stepMap: Record<string, number> = {
      ArrowRight: 7,
      ArrowLeft: -7,
      ArrowDown: 1,
      ArrowUp: -1,
    };
    const step = stepMap[e.key];
    if (step) {
      e.preventDefault();
      moveTo(focusedIdx + step);
    } else if (e.key === "Home") {
      e.preventDefault();
      moveTo(0);
    } else if (e.key === "End" && data) {
      e.preventDefault();
      moveTo(data.days.length - 1);
    }
  };

  const activeDay = data && hoveredIdx !== null ? data.days[hoveredIdx] : null;
  const activeDate = activeDay ? toDate(activeDay.date) : null;
  const activeTitle = activeDay
    ? activeDay.count === 0
      ? "No contributions"
      : plural(activeDay.count, "contribution")
    : null;
  const activeWhen = activeDate ? `${WEEKDAYS[activeDate.getUTCDay()]}, ${fmtLong.format(activeDate)}` : null;
  const sourceLabel = data?.demo ? "illustrative sample data" : "public GitHub contribution calendar";

  const fromLabel = subset.length > 0 ? fmtShort.format(toDate(subset[0].date)) : "—";
  const toLabel = subset.length > 0 ? fmtShort.format(toDate(subset[subset.length - 1].date)) : "—";

  return (
    <section className="section activity" id="activity" aria-labelledby="activity-title">
      <div className="container">
        <header className="section-head">
          <p className="section-index" data-reveal>
            <b>02</b> Commit log
          </p>
          <h2 className="section-title" id="activity-title" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            A year of building, <em>one commit</em> at a time.
          </h2>
        </header>

        <div ref={rootRef} className="heatmap" data-heatmap data-reveal="fade">
          <div className="heatmap__top">
            <div className="heatmap__ranges" role="group" aria-label="Time range">
              {[
                { val: "all" as const, label: "Full year" },
                { val: "182" as const, label: "6 months" },
                { val: "90" as const, label: "90 days" },
              ].map((btn) => (
                <button
                  key={btn.val}
                  type="button"
                  data-range={btn.val}
                  aria-pressed={range === btn.val}
                  onClick={() => setRange(btn.val)}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <p className="heatmap__source mono" data-heatmap-source>
              {!data ? (
                "Loading contribution data…"
              ) : data.demo ? (
                <>
                  <span className="badge badge--demo">Demo</span>
                  Illustrative sample — live snapshot unavailable offline.
                </>
              ) : (
                <>
                  <span className="badge">Real data</span>
                  Public GitHub calendar for{" "}
                  <a
                    className="link-u"
                    href={PORTFOLIO_PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @{data.login || PORTFOLIO_PROFILE.githubUsername}
                  </a>{" "}
                  · snapshot {data.fetchedAt ? fmtShort.format(new Date(data.fetchedAt)) : "latest"}
                </>
              )}
            </p>
          </div>

          <dl className="heatmap__stats" data-heatmap-stats aria-live="polite">
            <div>
              <dt className="mono">Contributions</dt>
              <dd data-stat="total">
                {data ? (
                  <>
                    {stats.total.toLocaleString("en-GB")}
                    <small>
                      {fromLabel} – {toLabel}
                    </small>
                  </>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt className="mono">Active days</dt>
              <dd data-stat="active">
                {data ? (
                  <>
                    {stats.active}
                    <small>of {subset.length} days</small>
                  </>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt className="mono">Longest streak</dt>
              <dd data-stat="streak">
                {data ? (
                  <>
                    {stats.best}
                    <small>consecutive days</small>
                  </>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt className="mono">Busiest day</dt>
              <dd data-stat="peak">
                {data ? (
                  stats.peak ? (
                    <>
                      {stats.peak.count}
                      <small>{fmtShort.format(toDate(stats.peak.date))}</small>
                    </>
                  ) : (
                    <>
                      0<small>no activity</small>
                    </>
                  )
                ) : (
                  "—"
                )}
              </dd>
            </div>
          </dl>

          <div ref={scrollerRef} className="heatmap__scroller" onScroll={hideTip}>
            <div className="heatmap__board">
              <div className="heatmap__months" aria-hidden="true">
                {monthLabels.map((m, idx) => (
                  <span
                    key={`${m.text}-${idx}`}
                    style={{ left: `calc(${m.col} * (var(--cell) + var(--gap)))` }}
                  >
                    {m.text}
                  </span>
                ))}
              </div>

              <div className="heatmap__days mono" aria-hidden="true">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              <div
                ref={gridRef}
                className={`heatmap__grid${isLive ? " is-live" : ""}`}
                role="grid"
                aria-label="Daily GitHub contributions. Use arrow keys to move between days."
                onPointerLeave={hideTip}
                onKeyDown={onGridKeyDown}
                data-offset={offset}
              >
                {rowsByDow.map((rowCells, dowIdx) => (
                  <div key={dowIdx} role="row">
                    {rowCells.map(({ day, idx, week, dow }) => {
                      const d = toDate(day.date);
                      const dimmed = !inRangeFn(day);
                      const isSel = focusedIdx === idx;
                      return (
                        <span
                          key={day.date}
                          ref={(el) => {
                            cellRefs.current[idx] = el;
                          }}
                          className={`cell${dimmed ? " is-dim" : ""}`}
                          role="gridcell"
                          tabIndex={isSel ? 0 : -1}
                          aria-selected={isSel ? "true" : undefined}
                          data-l={day.level}
                          data-i={idx}
                          aria-label={`${day.count === 0 ? "No" : day.count} contribution${
                            day.count === 1 ? "" : "s"
                          } on ${WEEKDAYS[dow]}, ${fmtLong.format(d)}`}
                          style={
                            {
                              gridColumn: week + 1,
                              gridRow: dow + 1,
                              "--w": week,
                            } as React.CSSProperties
                          }
                          onPointerOver={() => showCellTip(idx)}
                          onFocus={() => showCellTip(idx)}
                          onBlur={hideTip}
                          onClick={() => moveTo(idx)}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="heatmap__foot">
            <p className="heatmap__readout" aria-live="polite">
              {activeTitle && activeWhen ? (
                <>
                  <b>{activeTitle}</b> · {activeWhen}
                </>
              ) : (
                "Hover or focus a day to inspect it."
              )}
            </p>
            <div className="heatmap__legend" aria-label="Activity levels: none, low, medium, high, highest">
              <span className="mono">Less</span>
              <i data-l="0"></i>
              <i data-l="1"></i>
              <i data-l="2"></i>
              <i data-l="3"></i>
              <i data-l="4"></i>
              <span className="mono">More</span>
            </div>
          </div>

          <div
            ref={tipRef}
            className="heatmap__tip glass"
            role="tooltip"
            hidden={!activeDay || !tipPos}
            style={tipPos ? { left: `${tipPos.x}px`, top: `${tipPos.y}px` } : undefined}
          >
            {activeTitle && activeWhen && (
              <>
                <b>{activeTitle}</b>
                <span>{activeWhen}</span>
                <br />
                <span>Source: {sourceLabel}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommitHeatmap;
