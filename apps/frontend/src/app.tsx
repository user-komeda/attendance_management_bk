import { Errored, Loading, onHydrationEnd } from 'solid-js'

import Nav from '~/components/Nav'
import { Router } from '~/router'
import '~/app.css'

export default function App() {
  if (typeof document !== 'undefined') {
    onHydrationEnd(() => {
      document.body.dataset.hydrated = 'true'
    })
  }
  return (
    <Router>
      {(props) => (
        <>
          <Nav />
          <Errored
            fallback={(err) => {
              const error = err()
              return (
                <div>
                  {error instanceof Error
                    ? error.message || String(error)
                    : String(error)}
                </div>
              )
            }}
          >
            <Loading>{props.children}</Loading>
          </Errored>
        </>
      )}
    </Router>
  )
}
