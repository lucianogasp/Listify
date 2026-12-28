import { useState, useEffect } from 'react';

// import components
import { ListCard } from '@/components/ListCard/ListCard';
import { AddingNewList } from '@/components/AddingNewList/AddingNewList';
import { AddNewList } from '@/components/AddNewList/AddNewList';
import { PostListButton } from '@/components/PostListButton/PostListButton';

// import modules
import { ApiHandler } from '@/services/ApiHandler';
import { HandleFormData } from '@/utils/HandleFormData';
import './Dashboard.css';

// import types
import { 
  type ListApi, 
  type ItemApi, 
  type ListsData, 
  type ItemsData, 
  type ListBodyObject
} from './Dashboard.data';

const getAllApi = async <TData,>(endpoint: string): Promise<TData | undefined> => {
  const token = localStorage.getItem('token') ?? undefined;

  const apiService = ApiHandler.createInstance(endpoint, token);
  const data = await ApiHandler.request<TData, null>(
    apiService,
    'GET'
  );

  if(!data) {
    throw new Error('Failed to obtain data from the API');
  }

  return data;
};

const postListsApi = async <TData, TBody>(endpoint: string, bodyObject?: TBody): Promise<TData> => {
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

export const Dashboard = () => {
  const [listArr, setListArr] = useState<ListApi[]>([]);
  const [itemArr, setItemArr] = useState<ItemApi[]>([]);
  const [isAddingNewList, setIsAddingNewList] = useState<boolean>(false);

  
  const updateDashboardArray = async (): Promise<void> => {
    try {
      const listsData = await getAllApi<ListsData>('http://localhost:3000/lists');
      const itemsData = await getAllApi<ItemsData>('http://localhost:3000/lists/items');

      if(listsData) setListArr(listsData.lists);
      if(itemsData) setItemArr(itemsData.items);
    } catch(err) {
      console.error(err);
    }
  };

  const handlePostList = async (event: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if(!isAddingNewList) return;

    try {
      const formValues = HandleFormData.extractFormData(
        new FormData(event.currentTarget), 
        ['name', 'description']
      );

      const name = HandleFormData.validateType(formValues.name, 'string') as string;
      const description = HandleFormData.validateType(formValues.description, 'string') as string;

      await postListsApi<ListApi, ListBodyObject>(
        'http://localhost:3000/lists',
        {
          name,
          description
        }
      );

      await updateDashboardArray();
      
      setIsAddingNewList(false);
    } catch(err) {
      console.error(err);
    }
  };

  useEffect((): void => {
    (async (): Promise<void> => {
      await updateDashboardArray();
    })();
  }, []);

  return (
    <main className='dashboard-main-container'>
    <ul>
      {listArr.map((list) => (
        <li key={list.id}>
          <ListCard 
            id={list.id}
            name={list.name} 
            description={list.description}
            items={itemArr.filter((item) => item.list_id === list.id)}
            updateDashboard={updateDashboardArray}
          >
          </ListCard>
        </li>
      ))}
      
      <li>
        {isAddingNewList ? (<AddingNewList onPost={handlePostList} />) : (<AddNewList createNewList={() => setIsAddingNewList(true)} />)}
      </li>

      <li>
        <PostListButton />
      </li>
    </ul>
    </main>
  );
}