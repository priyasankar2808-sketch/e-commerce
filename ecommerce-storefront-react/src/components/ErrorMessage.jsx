export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-box error-box">
      <h2>Something went wrong</h2>
      <p>{message}</p>
      {onRetry && <button className="button button-primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}