import { createContext } from 'react';
import type { Dispatch, SetStateAction} from 'react';
import type { IStories } from '../../types';

export interface IStoriesContextType {
    stories: IStories;
    setStories: Dispatch<SetStateAction<IStories>>;
}

export const StoriesContext = createContext<IStoriesContextType>(
    {
        stories: {},
        setStories: () => {}
    } as unknown as IStoriesContextType
);
