import {SwiperSlide, Swiper} from 'swiper/react';
import { MEDIA_URL } from '../../helpers/constants.ts';
import closeIcon from '../../assets/icons/close-30.png'
import type { IStory} from '../../types';
import styles from './stories.module.css';
import 'swiper/css';
import type {Dispatch, SetStateAction} from "react";
import type { Swiper as SwiperClass } from "swiper/types";

interface IStoriesProps {
    stories: IStory[];
    selectedId: number
    closeStories: () => void;
    setViewed: Dispatch<SetStateAction<number[]>>;
}

const Stories = ({ stories, closeStories, selectedId, setViewed }: IStoriesProps) => {
    
    const handleView = (swiper: SwiperClass) => {
        const currentIndex = swiper.activeIndex;
        const currentStoryId = stories[currentIndex].id;
        
        setViewed(prevState => [...prevState.filter(prevId => prevId !== currentStoryId), currentStoryId])
    }
    
    return (
        <div className={styles.container}>
            <Swiper onSlideChange={handleView} initialSlide={stories.findIndex(story => story.id === selectedId)} direction='vertical' className={styles.content}>
                <img className={styles.close} src={closeIcon} alt="close" onClick={closeStories} />
                {stories.map((story) => (
                    <SwiperSlide key={story.id}>
                        <video className={styles.video} src={`${MEDIA_URL}${story.video_path}`} autoPlay />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default Stories;
