import { useEffect, useState } from 'react';
import { MEDIA_URL } from '../helpers/constants.ts';

interface IPropsPhoto {
    main_photo: string;
}

export const useCheckImgLoaded = <T extends IPropsPhoto>(imagesData: T[]) => {
    const [allImagesLoaded, setAllImagesLoaded] = useState<boolean>(false);
    
    useEffect(() => {
        if (!imagesData || imagesData.length === 0) return;
        
        const loadImages = imagesData.map(story => {
            return new Promise<void>((resolve, reject) => {
                const img = new Image();
                img.src = `${MEDIA_URL}/${story.main_photo}`;
                img.onload = () => resolve();
                img.onerror = () => reject();
            });
        });
        
        Promise.all(loadImages)
            .then(() => setAllImagesLoaded(true))
    }, [imagesData]);
    
    return allImagesLoaded;
}
