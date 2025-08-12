import { useContext, useEffect, useState } from 'react';
import { StoriesContext } from '../../context/StoriesContext/StoriesContext.ts';
import { useCheckImgLoaded } from '../../hooks/useCheckImgLoaded.ts';
import { useFetchStories } from '../../hooks/useFetchStories.ts';
import Skeleton from '../../components/Skeleton/Skeleton.tsx';
import Stories from '../../components/Stories/Stories.tsx';
import Circle from '../../components/Circle/Circle.tsx';
import { MEDIA_URL } from '../../helpers/constants.ts';
import styles from './home.module.css';

const Home = () => {
    const getStories = useFetchStories()
    const { stories: { stories } } = useContext(StoriesContext)
    
    const [selected, setSelected] = useState<number>(0);
    const [viewed, setViewed] = useState<number[]>([]);
    
    const allImagesLoaded = useCheckImgLoaded(stories)
    
    const handleSelect = (id: number) => {
        setSelected(id)
        setViewed(prevViewed => [...prevViewed.filter(prevId => prevId !== id), id])
    }
    
    const handleClose = () => {
        setSelected(0);
    }
    
    useEffect(() => {
        getStories()
    }, [])
    
    if (!stories || !allImagesLoaded) {
        return <Skeleton/>;
    }
    
    return (
        <>
            {stories?.map((story) => (
                <Circle isActive={!viewed.includes(story.id)} key={story.id}>
                    <img
                        alt={story.name_en}
                        className={styles.image}
                        src={`${MEDIA_URL}/${story.main_photo}`}
                        onClick={() => handleSelect(story.id)}
                    />
                </Circle>
            ))}
            {selected ? (
                <Stories
                    stories={stories}
                    setViewed={setViewed}
                    selectedId={selected}
                    closeStories={handleClose}
                />
            ) : null}
        </>
    );
};

export default Home;
