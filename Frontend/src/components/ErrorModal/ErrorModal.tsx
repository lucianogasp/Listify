import "./ErrorModal.css";

type ErrorModalProps = {
  messageError: string;
  onClose: () => void;
};

export const ErrorModal = ({ messageError, onClose }: ErrorModalProps) => {
  return (
    <div className='error-modal-overlay'>
      <div className='error-modal'>
        <div className='close'>
          <button type='button' onClick={onClose}>
            x
          </button>
        </div>

        <div className='message'>
          <h1>Failed to login or register.</h1>
          <h2>Message: </h2>
          <p>{messageError}</p>
        </div>
      </div>
    </div>
  );
}