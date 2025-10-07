'use client'

import React, { useState, useCallback } from 'react'

/**
 * 🧩 Child component
 *
 * Wrapped in React.memo — it will only re-render if its props change.
 * That’s why it’s perfect for demonstrating how useCallback helps.
 */
const ChildButton = React.memo(({ onClick, label }: { onClick: () => void; label: string }) => {
    console.log(`🎈 Rendering <ChildButton />: ${label}`)
    return (
        <button onClick={onClick} style={{ padding: '8px 16px', marginRight: 10 }}>
            {label}
        </button>
    )
})

export default function UseCallbackDemo() {
    /**
     * Two independent states:
     * - count: will be displayed and updated.
     * - theme: toggled to simulate unrelated UI updates.
     */
    const [count, setCount] = useState(0)
    const [dark, setDark] = useState(false)

    // ❌ Without useCallback:
    // Each render creates a new function reference → ChildButton re-renders every time
    // const increment = () => setCount((c) => c + 1)

    // ✅ With useCallback:
    // The same function reference is reused between renders (until dependencies change)
    const increment = useCallback(() => {
        setCount((c) => c + 1)
    }, [])

    return (
        <div
            style={{
                padding: 40,
                fontFamily: 'sans-serif',
                lineHeight: 1.6,
                backgroundColor: dark ? '#222' : '#fff',
                color: dark ? '#fff' : '#000',
                minHeight: '100vh',
                transition: 'all 0.3s ease',
            }}
        >
            <h1>⚡ useCallback Demo</h1>

            <section style={{ maxWidth: 700 }}>
                <p>
                    <strong>What is <code>useCallback</code>?</strong>
                    <br />
                    <code>useCallback</code> memoizes a <strong>function</strong> so that its reference
                    doesn’t change between renders — unless one of its dependencies changes.
                </p>

                <p>
                    In React, functions are recreated every time a component re-renders.
                    This means that if you pass a new function as a prop to a memoized child,
                    it will still re-render because its prop reference changed.
                </p>

                <pre
                    style={{
                        background: '#484848',
                        padding: 16,
                        borderRadius: 8,
                        overflowX: 'auto',
                        fontSize: 13,
                        color: '#fff',
                    }}
                >
{`const handleClick = useCallback(() => {
  doSomething(value)
}, [value])`}
        </pre>

                <p>
                    In this example, the <code>ChildButton</code> component is wrapped in <code>React.memo</code>.
                    Without <code>useCallback</code>, it would re-render every time the parent re-renders,
                    because a new <code>onClick</code> function is created on each render.
                </p>
            </section>

            <hr style={{ margin: '24px 0' }} />

            <div>
                <h3>Count: {count}</h3>

                <div style={{ marginBottom: 16 }}>
                    <ChildButton onClick={increment} label="Increment count" />
                    <button
                        onClick={() => setDark((prev) => !prev)}
                        style={{
                            padding: '8px 16px',
                            background: dark ? '#555' : '#000',
                            border: 'none',
                            borderRadius: 6,
                            cursor: 'pointer',
                        }}
                    >
                        Toggle Theme
                    </button>
                </div>
            </div>

            <p style={{ color: '#666', marginTop: 10 }}>
                🔍 Open <code>Console</code> — you’ll see <strong>“Rendering &lt;ChildButton /&gt;”</strong>
                only when the function prop <code>onClick</code> changes.
                <br />
                With <code>useCallback</code>, it stays stable — so the child doesn’t re-render unnecessarily.
            </p>

            <hr style={{ margin: '24px 0' }} />

            <section style={{ maxWidth: 700 }}>
                <h2>🧠 When to Use useCallback</h2>
                <ul>
                    <li>When passing callbacks to <code>React.memo</code> child components.</li>
                    <li>When using callbacks inside <code>useEffect</code> dependencies.</li>
                    <li>When you want stable function references for performance reasons.</li>
                </ul>

                <h2>🚫 When NOT to Use useCallback</h2>
                <ul>
                    <li>If your component doesn’t pass functions to children.</li>
                    <li>If the function is very cheap and re-creation has no cost.</li>
                    <li>If you don’t use <code>React.memo</code> — it won’t make any difference.</li>
                </ul>

                <p style={{ marginTop: 10, color: '#888' }}>
                    Think of <code>useCallback</code> as <strong>“useMemo for functions”</strong>.
                </p>
            </section>
        </div>
    )
}
