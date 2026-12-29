export type Song = {
    id: string
    title: string,
    author: string,

    displayTitle?: string,
    displayAuthor?: string,
}

export type Section = {
    name?: string,
    startTime?: number,
    songId: string,
}

export type SongKey = {
    key: string,
    sections?: Section[],
}
