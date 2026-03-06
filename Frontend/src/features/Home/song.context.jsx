import { useState, createContext } from "react";


export const SongContext = createContext()

export const SongContextProvider = ({ children }) => {

    const [song, setSong] = useState({
            _id: "69a94f8653b3a998ee11a548",
            url: "https://ik.imagekit.io/yappingBest/moodify/songs/Tu_Hai_Ki_Nahi_-_Songspk.namemp3_eZpsUNbyiQ",
            posterUrl : "https://ik.imagekit.io/yappingBest/moodify/posters/Tu_Hai_Ki_Nahi_-_Songspk.name_efcMaB36M.jepg",
            title : "Tu Hai Ki Nahi - Songspk.name",
            mood : "sad",
            __v: 0
    })

const [loading, setLoading] = useState(false)


return (
    <SongContext.Provider value={{ loading, song, setLoading, setSong }}>
        {children}
    </SongContext.Provider>
)
}
