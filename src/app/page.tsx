'use client'

import Link from 'next/link'
import React from 'react'

const demos = [
  { href: '/use-memo', title: 'useMemo', description: 'Мемоізація важких обчислень' },
  { href: '/use-callback', title: 'useCallback', description: 'Оптимізація переданих функцій' },
  { href: '/react-memo', title: 'React.memo', description: 'Запобігання зайвих ререндерів компонентів' },
  { href: '/use-transition', title: 'useTransition', description: 'Плавне оновлення UI при важких змінах' },
  { href: '/use-deferred-value', title: 'useDeferredValue', description: 'Відкладене оновлення при введенні' },
]

export default function HomePage() {
  return (
      <main
          style={{
            padding: '40px',
            fontFamily: 'sans-serif',
          }}
      >
        <h1>🔬 React Optimization Lab</h1>
        <p style={{ marginBottom: 20 }}>
          Тут ми тестуємо різні <strong>React optimization hooks</strong> у реальних прикладах.
        </p>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {demos.map((demo) => (
              <li
                  key={demo.href}
                  style={{
                    marginBottom: 16,
                    padding: '16px 20px',
                    border: '1px solid #ccc',
                    borderRadius: 8,
                    transition: 'all 0.2s ease',
                  }}
              >
                <Link href={demo.href} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h2 style={{ margin: 0 }}>{demo.title}</h2>
                  <p style={{ margin: '4px 0 0', color: '#666' }}>{demo.description}</p>
                </Link>
              </li>
          ))}
        </ul>
      </main>
  )
}
