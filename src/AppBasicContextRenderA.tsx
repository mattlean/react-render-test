import { useEffect, useState, createContext, useContext } from "react";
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
          <ul><Parent /></ul>
        </li>
      </ul>
    </SetSecretContext>
  </SecretContext>
}

/**
 * Example A explicitly defines components within each other.
 * For example, <Parent>'s JSX explicitly creates <Child>, and <Grandparent>'s JSX explicitly creates <Parent>.
 * The result is that when context updates, <Grandparent>, <Parent>, and <Child> all rerender.
 * For more info: https://blog.isquaredsoftware.com/2020/05/blogged-answers-a-mostly-complete-guide-to-react-rendering-behavior/#updating-context-values
 */
export default function AppBasicContextRenderA() {
  useEffect(() => {
    console.log('[COMMIT]: AppContextRenderA')
  })

  console.log('[RENDER]: AppContextRenderA')

  return (
    <>
      <h1>AppBasicContextRenderA</h1>
      <Stranger />
      <Grandparent />
    </>
  )
}

