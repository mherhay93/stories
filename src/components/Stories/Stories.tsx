import { SwiperSlide, Swiper } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper/types';
import { type Dispatch, type SetStateAction, useRef, useState } from 'react';
import {colors, MEDIA_URL} from '../../helpers/constants.ts';
import closeIcon from '../../assets/icons/close-30.png';
import MuteIcon from '../../assets/icons/MuteIvon.tsx';
import PLayIcon from '../../assets/icons/PlayIcon.tsx';
import type { IStory } from '../../types';
import Spinner from '../Spinner/Spinner.tsx';
import styles from './stories.module.css';
import 'swiper/css';

interface IStoriesProps {
    stories: IStory[];
    selectedId: number
    closeStories: () => void;
    setViewed: Dispatch<SetStateAction<number[]>>;
}

const Stories = ({stories, closeStories, selectedId, setViewed}: IStoriesProps) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isLoaded, setIsLoaded] = useState(true);
    const [muted, setSetMuted] = useState<boolean>(false);
    const [visibleId, setVisibleId] = useState<number>(selectedId);
    
    const mutedColor = muted ? colors.red : colors.white
    
    const playVideo = async () => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0;
            await videoRef.current.play();
        }
    };
    
    const handleView = (swiper: SwiperClass) => {
        const currentIndex = swiper.activeIndex;
        const currentStoryId = stories[currentIndex].id;
        setVisibleId(currentStoryId);
        setViewed(prevViewed => [...prevViewed.filter(prevId => prevId !== currentStoryId), currentStoryId])
        setIsLoaded(true);
    }
    
    const handleMuted = () => {
        setSetMuted(prevMute => !prevMute);
    }
    
    const handleLoadedVideo = () => {
        setIsLoaded(false);
    }
    
    return (
        <div className={styles.container}>
            <Swiper
                direction='vertical'
                onSlideChange={handleView}
                className={styles.content}
                initialSlide={stories.findIndex(story => story.id === selectedId)}
            >
                <img className={styles.close} src={closeIcon} alt="close" onClick={closeStories}/>
                <div className={styles.buttons}>
                    <div onClick={handleMuted}>
                        <MuteIcon color={mutedColor}/>
                    </div>
                    <div onClick={playVideo}>
                        <PLayIcon/>
                    </div>
                </div>
                {isLoaded && <Spinner customClass={styles.spinner}/>}
                {stories.map((story) => (
                    <SwiperSlide key={story.id}>
                        {visibleId === story.id && (
                            <video
                                autoPlay
                                muted={muted}
                                ref={videoRef}
                                className={styles.video}
                                onLoadedData={handleLoadedVideo}
                                src={`${MEDIA_URL}${story.video_path}`}
                            />)}
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default Stories;
