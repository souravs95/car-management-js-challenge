
interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

const ErrorMessage = ({
  message,
  onRetry
}: ErrorMessageProps) => {

  return (
    <div className="error-container">

      <h3>Unable to load cars</h3>

      <p>{message}</p>

      <button onClick={onRetry}>
        Try Again
      </button>

    </div>
  );
};

export default ErrorMessage;
