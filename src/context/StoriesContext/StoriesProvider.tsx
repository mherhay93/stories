import { type PropsWithChildren, useMemo, useState } from 'react';

import { StoriesContext } from './StoriesContext.ts';
import type { IStories } from '../../types';

export const StoriesProvider = ({ children }: PropsWithChildren) => {
    const [stories, setStories] = useState<IStories>({} as IStories);
    
    const values = useMemo(() => ({
        stories,
        setStories,
    }), [stories])
    
    return (
        <StoriesContext.Provider value={values}>
            {children}
        </StoriesContext.Provider>
    );
};
