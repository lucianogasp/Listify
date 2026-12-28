import { useState } from 'react';

// import components
import { ItemCard } from '../ItemCard/ItemCard';
import { AddingNewItem } from '../AddingNewItem/AddingNewItem';
import { AddNewItem } from '../AddNewItem/AddNewItem';
import { PostItemButton } from '../PostItemButton/PostItemButton';
import './ListCard.css';

// import modules
import { ApiHandler } from '@/services/ApiHandler';
import { HandleFormData } from '@/utils/HandleFormData';

// import types
import type { ItemBodyObject, ItemApi } from '@/pages/Dashboard/Dashboard.data';

type ListCardProps = {
  id: number;
  name: string;
  description: string;
  items: ItemApi[];
  updateDashboard: () => Promise<void>;
}

const postItemsApi = async <TData, TBody>(endpoint: string, bodyObject?: TBody): Promise<TData> => {
  const token = localStorage.getItem('token') ?? undefined;

  const apiService = ApiHandler.createInstance(endpoint, token);
  const data = await ApiHandler.request<TData, TBody>(
    apiService,
    'POST',
    bodyObject
  );

  if(!data) {
    throw new Error('Failed to obtain data from the API');
  }

  return data;
}

export const ListCard = ({ id, name, description, items, updateDashboard }: ListCardProps) => {
  const [isAddingNewItem, setIsAddingNewItem] = useState<Boolean>(false);

  const handlePostItem = async (event: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
  
    if(!isAddingNewItem) return;
    
    try {
      const formValues = HandleFormData.extractFormData(
        new FormData(event.currentTarget), 
        ['title', 'is_prioritized', 'status']
      );

      const title = HandleFormData.validateType(formValues.title, 'string') as string;

      if(formValues.is_prioritized !== 'true' && formValues.is_prioritized !== null) {
        throw new Error('Incorrect type derived from FormDataValues in "is_prioritized" field.');
      }
      const is_prioritized = formValues.is_prioritized === 'true' ? true : false;
      const status = HandleFormData.validateType(formValues.status, 'string') as ItemBodyObject['status'];


      await postItemsApi<ItemApi, ItemBodyObject>(
        `http://localhost:3000/lists/${id}/items`,
        {
          title,
          is_prioritized,
          status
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