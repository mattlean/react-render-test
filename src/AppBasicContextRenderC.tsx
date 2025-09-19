import React, { useEffect, useState, createContext, useContext } from "react";
import type { SetStateAction, Dispatch } from 'react'

const SecretContext = createContext('')
const SetSecretContext = createContext<Dispatch<SetStateAction<string>> | null>(null)

function Stranger() {
  useEffect(() => {
    console.log('[COMMIT]: Stranger')
  })

  console.log('[RENDER]: Stranger')

  return <div>Stranger</div>
}

function Child() {
  const secret = useContext(SecretContext)
  const setSecret = useContext(SetSecretContext)

  useEffect(() => {
    console.log('[COMMIT]: Child')
  })

  console.log('[RENDER]: Child')

  const setSecretButton = setSecret !== null ? <button onClick={() => setSecret('bar')}>Update the secret</button> : null

  return <li>
    Child ({secret})
    {setSecretButton}
  </li>
}

function Parent() {
  useEffect(() => {
    console.log('[COMMIT]: Parent')
  })

  console.log('[RENDER]: Parent')

  return <li>
    Parent
    <ul><Child /></ul>
  </li>
}

const MemoizedParent = React.memo(Parent)

function Grandparent() {
  const [secret, setSecret] = useState('foo')

  useEffect(() => {
    console.log('[COMMIT]: Grandparent')
  })

  console.log('[RENDER]: Grandparent')

  return <SecretContext value={secret}>
    <SetSecretContext value={setSecret}>
      <ul>
        <li>
          Grandparent
          <ul><MemoizedParent /></ul>
        </li>
      </ul>
    </SetSecretContext>
  </SecretContext>
}

/**
 * Example C explicitly defines components within the JSX of each component like example A.
 * The only difference is that <Parent> is wrapped by React.memo.
 * The result is that when context updates, only <Grandparent> & <Child> rerender, whereas <Parent> is untouched, like example B.
 * For more info: https://blog.isquaredsoftware.com/2020/05/blogged-answers-a-mostly-complete-guide-to-react-rendering-behavior/#context-updates-and-render-optimizations
 */
export default function AppBasicContextRenderC() {
  useEffect(() => {
    console.log('[COMMIT]: AppContextRenderC')
  })

  console.log('[RENDER]: AppContextRenderC')

  return (
    <>
      <h1>AppBasicContextRenderC</h1>
      <Stranger />
      <Grandparent />
    </>
  )
}

