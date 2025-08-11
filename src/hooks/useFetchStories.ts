import { useContext } from 'react';

import { makeRequest } from '../helpers/requests.ts';
import { StoriesContext } from '../context/StoriesContext/StoriesContext.ts';
import { STORIES } from '../helpers/constants.ts';

export function useFetchStories() {
   const { setStories } = useContext(StoriesContext);
   
   return () => {
      makeRequest(STORIES).then((res) => {
         setStories(res);
      })
   }
}
