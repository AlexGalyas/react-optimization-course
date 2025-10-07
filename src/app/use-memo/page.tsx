'use client'

import React, { useState, useMemo } from 'react'

/**
 * 🧠 heavyComputation(num)
 *
 * This simulates a CPU-intensive calculation.
 * We’ll use it to demonstrate how `useMemo` prevents unnecessary recalculations
 * when the result does not depend on every render-triggering state.
 */
const heavyComputation = (num: number) => {
    console.log('🔁 Running heavy computation...')
    let total = 0
    for (let i = 0; i < 50_000_000; i++) {
        total += Math.sin(i + num)
    }
    return Math.round(total)
}

export default function UseMemoDemo() {
    /**
     * Two independent states:
     * - `number`: affects the computed value (heavy computation depends on it)
     * - `count`: unrelated state that will re-render the component
     */
    const [count, setCount] = useState(0)
    const [number, setNumber] = useState(0)

    /**
     * ❌ Without useMemo:
     * Every render calls heavyComputation(), even if `number` hasn’t changed.
     * That means clicking the counter button below will freeze the UI slightly.
     */
    // const computedValue = heavyComputation(number)

    /**
     * ✅ With useMemo:
     * React will only recompute the value when `number` changes.
     * If the component re-renders because of `count`, the cached result is reused.
     */
    const computedValue = useMemo(() => heavyComputation(number), [number])

    return (
        <div style={{ padding: 40, fontFamily: 'sans-serif', lineHeight: 1.6 }}>
            <h1>🧮 useMemo Demo</h1>

            <section style={{ maxWidth: 700 }}>
                <p>
                    <strong>What is <code>useMemo</code>?</strong>
                    <br />
                    <code>useMemo</code> is a React Hook that <strong>memoizes (caches) a computed value</strong>.
                    It only recomputes the result when one of its dependencies changes.
                </p>

                <p>
                    This helps avoid <em>expensive recalculations</em> during re-renders —
                    especially for functions that perform heavy loops, sorting, filtering,
                    or data transformations.
                </p>

                <pre style={{
                    background: '#4f4f4f',
                    padding: 16,
                    borderRadius: 8,
                    overflowX: 'auto',
                    fontSize: 13,
                }}>
{`const memoizedValue = useMemo(() => computeExpensiveValue(data), [data])`}
        </pre>

                <p>
                    In this demo, <code>heavyComputation()</code> is intentionally slow.
                    With <code>useMemo</code>, the function only runs when <code>number</code> changes —
                    not when you update unrelated state like <code>count</code>.
                </p>
            </section>

            <hr style={{ margin: '24px 0' }} />

            <div>
                <p>
                    Current number: <strong>{number}</strong>
                </p>
                <p>
                    Computed value: <strong>{computedValue}</strong>
                </p>

                <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
                    <button onClick={() => setNumber((n) => n + 1)}>Change number</button>
                    <button onClick={() => setCount((c) => c + 1)}>Increment counter ({count})</button>
                </div>
            </div>

            <p style={{ marginTop: 20, color: '#666' }}>
                Open <code>Console</code> and notice how many times
                <code> heavyComputation()</code> is triggered.
                <br />
                With <code>useMemo</code>, it only runs when <code>number</code> changes ✅
            </p>

            <hr style={{ margin: '24px 0' }} />

            <section style={{ maxWidth: 700 }}>
                <h2>🧩 When to Use useMemo</h2>
                <ul>
                    <li>To cache the result of <strong>heavy calculations</strong>.</li>
                    <li>To avoid recreating <strong>objects or arrays</strong> passed as props.</li>
                    <li>To prevent unnecessary re-renders of child components wrapped in <code>React.memo</code>.</li>
                </ul>

                <h2>🚫 When NOT to Use useMemo</h2>
                <ul>
                    <li>For <strong>simple calculations</strong> (it adds overhead).</li>
                    <li>To “prevent re-renders” (it doesn’t stop them, it only caches data).</li>
                    <li>When your computation is cheap and runs instantly.</li>
                </ul>

                <p style={{ marginTop: 10, color: '#888' }}>
                    Think of <code>useMemo</code> as a <strong>performance hint</strong> — not a magic bullet.
                </p>
            </section>
        </div>
    )
}
