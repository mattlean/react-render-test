import { useEffect, useState } from "react"

function Counter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('[COMMIT]: Counter')
  })

  console.log('[RENDER]: Counter')

  return <>
    <button onClick={() => {
      console.log(`[SETSTATE]: count = ${count + 1}`)
      setCount((c) => c + 1)
    }}>Click me: {count}</button>
    <button onClick={() => {
      console.log('[SETSTATE]: count = 0')
      setCount(0)
    }}>Reset</button>
  </>
}

/**
 * This is a basic React counter example. When setState changes <Counter>'s state, it will rerender.
 */
export default function AppBasicRender() {
  useEffect(() => {
    console.log('[COMMIT]: AppBasicRender')
  })

  console.log('[RENDER]: AppBasicRender')

  return <div>
    <h1>AppBasicRender</h1>
    <Counter />
  </div>
}
