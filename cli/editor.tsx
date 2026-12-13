// Local companion for the CLI and MCP. Never included in the public website.
import { createRoot } from 'react-dom/client'
import '../dist/style.css'
import '../starters/layout.css'
import { entries } from './entries'
import { Editor } from './editor/Editor'

createRoot(document.getElementById('root')!).render(<Editor items={entries()} />)
