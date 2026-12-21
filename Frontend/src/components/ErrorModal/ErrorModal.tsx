import "./ErrorModal.css";

type ErrorModalProps = {
  onClose: () => void;
  titleError: string;
  statusError?: number;
  messageError: string;
  dataError?: object;
};

export const ErrorModal = ({ onClose, titleError, statusError, messageError, dataError }: ErrorModalProps) => {
  return (
    <div className='error-modal-overlay'>
      <div className='error-modal'>
        <div className='close'>
          <button type='button' onClick={onClose}>
            x
          </button>
        </div>

        <div className='info'>
          <h1>{titleError}</h1>
          {statusError && 
            <h2>Status Code: {statusError}</h2>
          }
          <h2>Message: </h2>
          <p>{messageError}</p>
          {dataError && (
            <div>
              <h2>Data:</h2>
              <pre>{JSON.stringify(dataError, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}