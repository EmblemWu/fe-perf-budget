type AsyncFeedbackProps = {
  title: string
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function AsyncFeedback({ title, message, actionLabel, onAction }: AsyncFeedbackProps) {
  return (
    <section className="feedback-card" role="status">
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && onAction ? (
        <button type="button" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </section>
  )
}
