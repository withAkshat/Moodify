import FaceExpression from '../../expression/components/FaceExpression'
import Player from '../components/Player'
import { useSong } from '../hooks/useSong'

const Home = () => {

  const { handleGetSong } = useSong()

  return (
    <div>
      <FaceExpression onClick={(expression) => handleGetSong({ mood: "sad" })} />
      <Player />
    </div>
  )
}

export default Home
