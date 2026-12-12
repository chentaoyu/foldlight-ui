// Only instrument direct uses of public components in examples, not nested library internals.
import React from 'react'
import * as real from '../dist/react.js'
function wrap(name) {
  return function Traced(props) {
    const child = React.createElement(real[name], props)
    if (props.open === false) return child
    return React.createElement(
      React.Profiler,
      { id: name, onRender: (key) => window.seen.add(key) },
      child,
    )
  }
}
// tests/projects.mjs appends named exports from the actual build.
