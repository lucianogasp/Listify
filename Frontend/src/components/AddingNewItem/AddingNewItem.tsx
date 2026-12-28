import './AddingNewItem.css';

type AddingNewItemProps = {
  onPost: (event: React.SubmitEvent<HTMLFormElement>) => void;
}

export const AddingNewItem = ({onPost}: AddingNewItemProps) => {
  return (
    <form
      id='adding-item-form'
      className='adding-new-item'
      onSubmit={onPost}
    >
      <input name="title" type="text" required/>

      <select name="status" required>
        <option value="PENDING">PENDING</option>
        <option value="IN_PROGRESS">IN PROGRESS</option>
        <option value="COMPLETED">COMPLETED</option>
        <option value="CANCELLED">CANCELLED</option>
      </select>

      <label htmlFor="is_prioritized">Is Prioritized?</label>
      <input id="is_prioritized" type="checkbox" name="is_prioritized" value="true"/>
    </form>
  );
} 