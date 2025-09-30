import { useState } from 'react';
import BookmarksView from './BookmarksView';

function App() {
  const [showBookmarksView, setShowBookmarksView] = useState(false);
  const [username, setUsername] = useState(''); // State for username

  const handleAddProfile = () => {
    console.log('Fetching bookmarks for:', username);
    setShowBookmarksView(true);
  };

  const handleUsernameChange = (event) => {
    setUsername(event.target.value);
  };

  return (
    <div className="w-[1440px] h-[800px] relative bg-neutral-50 overflow-hidden">
      {!showBookmarksView ? (
        <>
          <div className="w-96 left-[505px] top-[237px] absolute text-center justify-start"><span className="text-zinc-800 text-6xl font-normal font-['Instrument_Serif'] leading-[76.80px]">Import your </span><span className="text-sky-500 text-6xl font-normal font-['Instrument_Serif'] leading-[76.80px]">Twitter</span><span className="text-zinc-800 text-6xl font-normal font-['Instrument_Serif'] leading-[76.80px]"> bookmarks</span></div>
          <div className="w-96 left-[520px] top-[415px] absolute inline-flex flex-col justify-start items-center gap-3">
            <div className="self-stretch text-center justify-start text-neutral-500 text-xl font-normal font-['Inter'] leading-loose">Add your twitter profile</div>
            <div className="self-stretch h-14 pl-6 pr-2 py-4 bg-neutral-200 rounded-[100px] inline-flex justify-start items-center gap-2">
              <input
                type="text"
                className="flex-1 bg-transparent border-none outline-none text-neutral-800 text-base font-medium font-['Inter'] leading-normal placeholder-neutral-400"
                placeholder="e.g. @johndoe"
                value={username}
                onChange={handleUsernameChange}
              />
              <div className="p-2 opacity-30 bg-blue-400 rounded-[100px] flex justify-start items-center gap-2" onClick={handleAddProfile}>
                <div className="w-6 h-6 relative overflow-hidden">
                  <div className="w-5 h-4 left-[2.62px] top-[4.12px] absolute bg-slate-50"></div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <BookmarksView username={username} />
      )}
    </div>
  );
}

export default App;
