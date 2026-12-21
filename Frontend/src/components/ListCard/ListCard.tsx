import { useState } from 'react';

// import components
import { ItemCard } from '../ItemCard/ItemCard';
import { AddingNewItem } from '../AddingNewItem/AddingNewItem';
import { AddNewItem } from '../AddNewItem/AddNewItem';
import { PostItemButton } from '../PostItemButton/PostItemButton';
import './ListCard.css';

// import modules
import { ApiHandler } from '@/services/ApiHandler';
import { ValidateFormData } from '@/utils/ValidateFormData';

// import types
import type { ItemApi } from '@/pages/Dashboard/Dashboard.data';

type ListCardProps = {
  id: number;
  name: string;
  description: string;
  items: ItemApi[];
  updateDashboard: () => Promise<void>;
}

export const ListCard = ({ id, name, description, items, updateDashboard }: ListCardProps) => {
  const [isAddingNewItem, setIsAddingNewItem] = useState<Boolean>(false);

  const handlePostItem = async (event: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
  
    if(!isAddingNewItem) return;
    
    const token = localStorage.getItem('token') ?? undefined;

    const formData = new FormData(event.currentTarget);
    const titleForm = formData.get('title');
    // const isPrioritizedForm = formData.get('is_prioritized');
    const statusForm = formData.get('status');
    try {
      ValidateFormData.validateType(titleForm, 'string');
      // ValidateFormData.validateType(isPrioritizedForm, 'boolean');
      ValidateFormData.validateType(statusForm, 'string');

      const apiService = ApiHandler.createInstance(
        `http://localhost:3000/lists/${id}/items`,
        token
      );
      await ApiHandler.request<unknown, unknown>(
        apiService,
        'POST',
        {
          title: titleForm as string,
          is_prioritized: false as boolean,
          status: statusForm as string
        }
      );

      await updateDashboard();

      setIsAddingNewItem(false);
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <section className='list-card'>
      <div className='name-field'>
        <h1>{name}</h1>
      </div>
      <div>
        <p>{description}</p>
      </div>
      
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <ItemCard
              title={item.title}
              is_prioritized={item.is_prioritized}
              status={item.status}
            />
          </li>
        ))}
        
        <li>
          {isAddingNewItem ? (<AddingNewItem onPost={handlePostItem} />) : (<AddNewItem createNewItem={() => setIsAddingNewItem(true)} />)}
        </li>

        <li><PostItemButton /></li>
      </ul>
    </section>
  );
}