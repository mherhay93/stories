export interface IStories {
    stories: IStory[]
    imagesPath: string
    stories_title: IStoriesTitle
}

export interface IStory {
    id: number
    title_en: string
    title_ru: string
    title_hy: string
    name_en?: string
    name_ru?: string
    name_hy?: string
    description_en?: string
    description_ru?: string
    description_hy?: string
    url?: string
    main_photo: string
    image: number
    images: string
    video: number
    video_path: string
    views: number
    likes: number
    liked: boolean
    buy_now: number
}

export interface IStoriesTitle {
    id: number
    title_en: string
    title_ru: string
    title_hy: string
}
