import React, { useState } from 'react';

function BookmarksView({ username }) {
  const [searchQuery, setSearchQuery] = useState('');

  const allBookmarks = [
    {
      id: 1,
      image: 'https://placehold.co/330x188',
      userAvatar: 'https://placehold.co/16x16',
      username: 'Username1',
      title: 'Bookmark title. Something interesting about React.',
      date: '29/09/2025',
      link: '#',
    },
    {
      id: 2,
      image: 'https://placehold.co/330x188',
      userAvatar: 'https://placehold.co/16x16',
      username: 'Username2',
      title: 'Another bookmark title. All about CSS and Tailwind.',
      date: '29/09/2025',
      link: '#',
    },
    {
      id: 3,
      image: 'https://placehold.co/330x188',
      userAvatar: 'https://placehold.co/16x16',
      username: 'Username3',
      title: 'A third bookmark. Design principles and UX.',
      date: '29/09/2025',
      link: '#',
    },
    {
      id: 4,
      image: 'https://placehold.co/330x188',
      userAvatar: 'https://placehold.co/16x16',
      username: 'Username4',
      title: 'Vite and React setup guide.',
      date: '29/09/2025',
      link: '#',
    },
  ];

  const filteredBookmarks = allBookmarks.filter((bookmark) =>
    bookmark.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div className="w-[1440px] h-[800px] relative bg-neutral-50 overflow-hidden pt-20">
      {/* Header with Bookmark Count, Search, and Settings */}
      <div className="w-[1440px] h-20 px-6 py-4 left-0 top-0 absolute bg-neutral-50 border-b border-black/10 flex justify-between items-center z-10">
        <div className="justify-start text-zinc-800 text-2xl font-normal font-['Instrument_Serif'] leading-7">
          Your bookmarks ({filteredBookmarks.length})
        </div>
        <div className="inline-flex items-center gap-4">
          <div className="w-64 h-10 px-4 py-2 bg-neutral-200 rounded-[100px] inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              className="flex-1 bg-transparent border-none outline-none text-neutral-800 text-base font-medium font-['Inter'] leading-normal placeholder-neutral-400"
              placeholder="Search..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <div className="p-2 opacity-30 bg-blue-400 rounded-[100px] flex justify-center items-center">
            {/* Settings Icon (Placeholder) */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.537 1.537 0 011.026 1.026c1.756.426 1.756 2.924 0 3.35a1.537 1.537 0 01-1.026 1.026c-.426 1.756-2.924 1.756-3.35 0a1.537 1.537 0 011.026-1.026c-1.756-.426-1.756-2.924 0-3.35a1.537 1.537 0 011.026-1.026z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <h2 className="text-center text-2xl font-bold mt-4">Bookmarks for: @{username}</h2>
      <div className="w-[1440px] px-6 left-0 top-[88px] absolute inline-flex justify-start items-center gap-6 flex-wrap content-center">
        {filteredBookmarks.map((bookmark) => (
          <div key={bookmark.id} className="w-80 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-black/10 inline-flex flex-col justify-start items-start overflow-hidden">
            <img className="self-stretch h-48 relative" src={bookmark.image} alt="bookmark image" />
            <div className="self-stretch px-4 pt-3 pb-4 flex flex-col justify-start items-start gap-2">
              <div className="inline-flex justify-start items-center gap-1">
                <img className="w-4 h-4 relative rounded-[100px]" src={bookmark.userAvatar} alt="username avatar" />
                <div className="justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-none">{bookmark.username}</div>
              </div>
              <div className="self-stretch justify-start text-zinc-800 text-2xl font-normal font-['Instrument_Serif'] leading-7">{bookmark.title}</div>
            </div>
            <div className="self-stretch p-4 inline-flex justify-between items-center">
              <div className="justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-none">{bookmark.date}</div>
              <a href={bookmark.link} target="_blank" rel="noopener noreferrer" className="justify-start text-zinc-800 text-xs font-normal font-['Inter'] underline leading-none">View on X</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookmarksView;
