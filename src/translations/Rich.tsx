import { Fragment } from 'react'

// Renders the light markup used in translation strings: **bold** becomes
// <strong className="font-medium"> and a \n becomes <br />. Nothing else is interpreted,
// and the text never goes through innerHTML.
export default function Rich({ text }: { text: string }) {
  return text.split('\n').map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {lineIndex > 0 && <br />}
      {line.split('**').map((part, partIndex) =>
        partIndex % 2 === 1 ? (
          <strong key={partIndex} className="font-medium">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </Fragment>
  ))
}
