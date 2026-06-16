import type { DragEvent } from 'react'
import './App.css'

const noteText = 'Dragged with the browser API'

function App() {
  const handleDragStart = (event: DragEvent<HTMLDivElement>) => {
    event.dataTransfer.effectAllowed = 'copy'
    event.dataTransfer.setData('text/plain', noteText)
  }

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()

    const droppedText = event.dataTransfer.getData('text/plain')
    const dropZone = event.currentTarget

    dropZone.dataset.status = droppedText
  }

  return (
    <main className="app">
      <section className="intro">
        <p className="eyebrow">Drag and Drop API POC</p>
        <h1>Drag the note into the box.</h1>
        <p>
          This is the native browser API: no library, no magic. The card writes
          plain text into <code>dataTransfer</code>, and the drop zone reads it.
        </p>
      </section>

      <section className="demo" aria-label="Drag and drop demo">
        <div
          className="note"
          draggable="true"
          onDragStart={handleDragStart}
        >
          <span>grab me</span>
          <strong>{noteText}</strong>
        </div>

        <div
          className="drop-zone"
          data-status="Nothing dropped yet"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <span>drop here</span>
        </div>
      </section>
    </main>
  )
}

export default App
