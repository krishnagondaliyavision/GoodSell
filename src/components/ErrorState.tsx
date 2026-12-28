type Props = {
  message: string;
  onRetry: () => void;
};

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div className="status-box error-box">
      <p>{message}</p>
      <button className="btn" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}