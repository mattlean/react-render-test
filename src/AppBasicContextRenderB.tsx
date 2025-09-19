import { useEffect, useState, createContext, useContext } from "react";
import type { PropsWithChildren, SetStateAction, Dispatch } from 'react'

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

  const setSecretButton = setSecret !== null ? <button onClick={() => {
    console.log('[SETSTATE]: secret = bar')
    setSecret('bar')
  }}>Update the secret</button> : null

  return <li>
    Child ({secret})
    {setSecretButton}
  </li>
}

function Parent({ children }: PropsWithChildren) {
  useEffect(() => {
    console.log('[COMMIT]: Parent')
  })

  console.log('[RENDER]: Parent')

  return <li>
    Parent
    <ul>{children}</ul>
  </li>
}

function Grandparent({ children }: PropsWithChildren) {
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
          <ul>{children}</ul>
        </li>
      </ul>
    </SetSecretContext>
  </SecretContext>
}

/**
 * Example B uses the children prop instead of explicitly defining components within the JSX of each component like example A.
 * The result is that when context updates, only <Grandparent> & <Child> rerender, whereas <Parent> is untouched, like example C.
 * For more info: https://overreacted.io/before-you-memo/
 */
export default function AppBasicContextRenderB() {
  useEffect(() => {
    console.log('[COMMIT]: AppContextRenderB')
  })

  console.log('[RENDER]: AppContextRenderB')

  return <>
    <h1>AppBasicContextRenderB</h1>
    <Stranger />
    <Grandparent>
      <Parent>
        <Child />
      </Parent>
    </Grandparent>
  </>
}

