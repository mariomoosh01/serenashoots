type PortingNoticeProps = {
  /** Sections of the original page that still need to be moved into React. */
  remaining: string[]
}

/**
 * Temporary stand-in for page sections that have not been ported from the
 * original static site yet. Delete this component once every page is complete.
 */
export default function PortingNotice({ remaining }: PortingNoticeProps) {
  return (
    <section>
      <div className="wrap">
        <div className="section-head">
          <span className="tag">Work in progress</span>
          <h2 className="display">Still to port</h2>
          <p className="sub">These sections exist in the original page and are not in the React app yet.</p>
        </div>
        <ul>
          {remaining.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
