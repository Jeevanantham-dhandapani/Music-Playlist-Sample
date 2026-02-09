import {Component} from 'react'
import {FiSearch} from 'react-icons/fi'
import {RiDeleteBin7Line} from 'react-icons/ri'
import './App.css'

const initialTracksList = [
  {
    id: '3b22e3fd-3d12-4ad1-9e38-90314219c4f4',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-perfect-img.png',
    name: 'Perfect',
    genre: 'Pop',
    duration: '4:04',
  },
  {
    id: '40f97965-ff45-469e-a635-b2ef9f1642ed',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-shape-of-you-img.png',
    name: 'Shape of You',
    genre: 'Divide',
    duration: '4:24',
  },
  {
    id: '782f916b-4056-44ec-a95f-5115c3f84904',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-visiting-hours.png',
    name: 'Visiting Hours',
    genre: 'Folk-Pop',
    duration: '3:49',
  },
  {
    id: 'fcf0dc77-3427-457c-9ee0-91b1dc39fece',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-shivers-img.png',
    name: 'Shivers',
    genre: 'Dance-Pop',
    duration: '3:58',
  },
  {
    id: '9c1bb890-d4d5-4edf-9d95-6959d716b442',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-bad-habits-img.png',
    name: 'Bad Habits',
    genre: 'Dance-Pop',
    duration: '4:01',
  },
  {
    id: '2216db9c-647f-4814-b880-179740e4d748',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-castle-on-the-hill-img.png',
    name: 'Castle on the Hill',
    genre: 'Pop&Rock',
    duration: '4:48',
  },
  {
    id: 'a5e30966-b760-4660-bf08-073135f7d010',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-happier-img.png',
    name: 'Happier',
    genre: 'Pop',
    duration: '3:36',
  },
  {
    id: '2d5c9bc0-b8b0-41c6-aa55-cb3b659d8604',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-photograph-img.png',
    name: 'Photograph',
    genre: 'Folk music',
    duration: '4:26',
  },
  {
    id: 'efd3d621-2c05-4941-acdc-0a1a0786bc53',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-galway-girl-img.png',
    name: 'Galway Girl',
    genre: 'Pop',
    duration: '3:20',
  },
  {
    id: 'e4b8e3b8-7776-4c09-8abc-ba328a8babe9',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-i-dont-care-img.png',
    name: "I Don't Care",
    genre: 'Pop',
    duration: '3:38',
  },
]

class App extends Component {
  state = {searchText: '', newTrack: initialTracksList}

  onSearchList = event => {
    this.setState({searchText: event.target.value})
  }

  onClickDelete = id => {
    this.setState(prevState => ({
      newTrack: prevState.newTrack.filter(each => each.id !== id),
    }))
  }

  render() {
    const {searchText, newTrack} = this.state
    const updatedList = newTrack.filter(each =>
      each.name.toLowerCase().includes(searchText.toLowerCase()),
    )
    return (
      <div className="bg-container">
        <div className="top-container">
          <h1 className="top-container-heading">Ed Sheeran</h1>
          <p className="top-container-description">Singer</p>
        </div>
        <div className="bottom-container">
          <div className="heading-search-container">
            <h1>Songs Playlist</h1>
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                className="search-input"
                onChange={this.onSearchList}
                onClick={this.onUpdateList}
                value={searchText}
              />
              <FiSearch />
            </div>
          </div>
          <ul className="songs-list-container">
            {updatedList.length !== 0 ? (
              updatedList.map(each => (
                <li className="song-list" key={each.id}>
                  <div className="image-title-card">
                    <img
                      src={each.imageUrl}
                      className="song-image"
                      alt="track"
                    />
                    <div className="songs-title-card">
                      <p className="title">{each.name}</p>
                      <p className="genre">{each.genre}</p>
                    </div>
                  </div>
                  <div className="right-card">
                    <p className="duration">{each.duration}</p>
                    <button
                      type="button"
                      className="delete-button"
                      data-testid="delete"
                      onClick={() => this.onClickDelete(each.id)}
                    >
                      <RiDeleteBin7Line />
                    </button>
                  </div>
                </li>
              ))
            ) : (
              <div className="empty-lists">
                <p className="no-songs">No Songs Found</p>
              </div>
            )}
          </ul>
        </div>
      </div>
    )
  }
}

export default App
