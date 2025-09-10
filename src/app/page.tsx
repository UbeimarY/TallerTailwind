import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 md:p-12">

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-x-10 gap-y-12 max-w-7xl mx-auto">

        <article className="lg:col-span-3 bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="grid md:grid-cols-2">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReUkwGcZhVtGGpKLAAhZKpk-gPrSgdZ2M-QQ&s"
              alt="Lamp"
              width={640}
              height={380}
              className="rounded-2xl mb-4 object-cover w-110 h-85 ml-6 mt-7"
            />
            <div className="p-6 mt-10 flex flex-col">
              <h2 className="text-2xl text-black font-semibold leading-snug">
                Green plants are going to Extinct about 500 times faster than they should, Study finds
              </h2>
              <p className="mt-5 text-sm text-gray-500">
                If you are the sort of person who just can not keep a plant alive, you are not alone,
                according to a new study published June 10 in the journal Nature.
              </p>
              <div className="mt-7 flex gap-4 items-center">
                <img
                  src="https://b2472105.smushcdn.com/2472105/wp-content/uploads/2023/01/Perfil-Profesional-_63-819x1024.jpg?lossy=1&strip=1&webp=1"
                  alt="Alexander"
                  width={60}
                  height={60}
                  className="rounded-full w-15 h-15"
                />
                <div className="text-sm">
                  <p className="font-medium text-black">Alexander Parkinson</p>
                  <p className="text-gray-500">Jun 20, 2019</p>
                </div>
              </div>
            </div>
          </div>
        </article>

        <aside className="bg-white rounded-2xl shadow-md p-6 lg:col-start-4">
          <nav className="flex flex-col gap-4 text-sm">

            <button type="button" className="w-full flex flex-row items-center gap-3 rounded-lg px-2 py-2 text-gray-500 font-bold hover:bg-gray-50">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-600">
                <span className="text-sm">🌐</span>
              </div>
              <span className="text-sm ">Global</span>
            </button>

            <button type="button" className="w-full flex flex-row items-center gap-3 rounded-lg px-2 py-2 text-gray-500 font-bold hover:bg-gray-50">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-600">
                <span className="text-sm">🗂️</span>
              </div>
              <span className="text-sm">Business</span>
            </button>

            <button type="button" className="w-full flex flex-row items-center gap-3 rounded-lg px-2 py-2 text-gray-500 font-bold hover:bg-gray-50">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-600">
                <span className="text-sm">🎮</span>
              </div>
              <span className="text-sm">Entertainment</span>
            </button>

            <button type="button" className="w-full flex flex-row items-center gap-3 rounded-lg px-2 py-2 text-black font-bold">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-black">
                <span className="text-sm">🏋️</span>
              </div>
              <span className="text-sm">Sports</span>
            </button>

            <button type="button" className="w-full flex flex-row items-center gap-3 rounded-lg px-2 py-2 text-gray-500 font-bold hover:bg-gray-50">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-600">
                <span className="text-sm">⭕</span>
              </div>
              <span className="text-sm">Health</span>
            </button>

          </nav>
        </aside>

        <article className="lg:row-span-2 bg-white rounded-2xl shadow-md overflow-hidden">
          <img
            src="https://gruponutresa.com/wp-content/uploads/2022/08/cafes.jpg"
            alt="Coffee"
            width={490}
            height={450}
            className="rounded-2xl mb-4 object-cover w-65 h-60 ml-4 mt-4"
          />
          <div className="p-6">
            <h3 className="font-bold text-gray-800">
              How to make the perfect morning coffee, according to the Science
            </h3>

            <div className="flex mt-6 items-center gap-4">
              <img
                src="https://www.noelia-jimenez.com/wp-content/uploads/2020/01/Foto-de-perfil-profesional-Pepa-Malaga-Fotografia_06-683x1024.jpg"
                alt="Tara"
                width={60}
                height={60}
                className="rounded-full w-15 h-15"
              />
              <div className="text-sm">
                <p className="font-medium text-black">Tara Gibson</p>
                <p className="text-gray-500">Jul 13, 2019</p>
              </div>
            </div>

          </div>
        </article>

        <section className="lg:col-start-2 lg:col-end-4 flex justify-center">
          <div className="bg-white rounded-2xl p-6 shadow-md flex flex-col justify-center h-[155px] lg:w-[485px] lg:-ml-0.5 mx-auto">
            <div className="flex items-center gap">
              <input
                type="text"
                placeholder="Search for articles"
                className="flex-1 h-10 px-4 rounded bg-gray-100 text-sm font-bold text-gray-600 border border-gray-200 focus:outline-none"
              />
              <button
                className="w-10 h-10 rounded bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 transition"
                aria-label="search"
              >
                🔎
              </button>
            </div>

            <div className="mt-4 flex gap-3 text-shadow-xs font-bold text-gray-600 flex-wrap">
              <button className="px-3 py-1 hover:bg-blue-100 hover:text-blue-600 transition">#Politics</button>
              <button className="px-3 py-1 hover:bg-blue-100 hover:text-blue-600 transition">#Science</button>
              <button className="px-3 py-1 hover:bg-blue-100 hover:text-blue-600 transition">#Movies</button>
              <button className="px-3 py-1 hover:bg-blue-100 hover:text-blue-600 transition">#Technology</button>
            </div>
          </div>
        </section>

        <article className="lg:col-span-1 bg-white rounded-2xl pl-5 pt-5 pb-5 shadow-md overflow-hidden h-[155px] items-center lg:col-start-4 flex lg:-ml-35 lg:row-start-2">
          <img
            src="https://media.admagazine.com/photos/68746cace90ffae5f8cc9218/3:2/w_2250,h_1500,c_limit/edificios-famosos-listado.jpg"
            alt="Short film thumbnail"
            width={160}
            height={120}
            className="rounded-lg w-40 h-30 object-cover"
          />
          <div className="flex flex-col justify-center flex-4 ml-4">
            <div className="flex items-start">
              <div
                aria-hidden="true"
                className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-blue-200 bg-transparent text-xs"
              >
                📹
              </div>
            </div>
            <h3 className="text-sm text-black font-bold leading-tight mt-2">
              An Inspiring Short Film
            </h3>
            <div className="flex items-center gap-2 mt-2 font-bold text-xs text-gray-600 ">
              <span aria-hidden="true">👁</span>
              <span>80,989</span>
            </div>
          </div>
        </article>

        <section className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-nowrap md:flex ">
          <div className="flex flex-nowrap items-center gap-6">
            <img
              src="https://b2472105.smushcdn.com/2472105/wp-content/uploads/2023/01/Perfil-Profesional-_28_1-819x1024.jpg?lossy=1&strip=1&webp=1"
              alt="Alex Morrison"
              width={200}
              height={220}
              className="rounded-2xl w-50 h-55 object-cover"
            />
            <div className="flex-1 flex flex-col h-full">
              <div>
                <h4 className="text-2xl font-semibold text-gray-800">Alex Morrison</h4>
                <p className="text-sm text-gray-500 font-bold mt-1">Senior Journalist</p>
              </div>

              <div className="mt-5 flex flex-col items-start">
                <div className="bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-22">
                  <div className="flex flex-col items-center">
                    <div className="text-xs text-gray-500 font-bold">Articles</div>
                    <div className="text-2xl text-black font-bold mt-3">34</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-xs text-gray-500 font-bold">Followers</div>
                    <div className="text-2xl text-black font-bold mt-3">980</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-xs text-gray-500 font-bold">Rating</div>
                    <div className="text-2xl text-black font-bold mt-3">8.9</div>
                  </div>
                </div>

                <div className="mt-4 flex gap-4">
                  <button className="px-16 py-3 border border-gray-300 text-gray-700 font-bold rounded-lg text-sm hover:bg-gray-50 transition">Chat</button>
                  <button className="px-16 py-3 bg-blue-500 text-white font-bold rounded-lg text-sm hover:bg-blue-600 transition">Follow</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="lg:col-start-4 lg:row-start-3 flex flex-col gap-10 lg:justify-end lg:items-end h-full">
          <div className="w-[300px] flex justify-between">
            <button className="w-20 h-20 rounded-full bg-white hover:bg-blue-100 text-gray-700 hover:text-blue-600 shadow-md transition">‹</button>
            <button className="w-20 h-20 rounded-full bg-white hover:bg-blue-100 text-gray-700 hover:text-blue-600 shadow-md transition">›</button>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-wrap gap-5 text-xs w-[300px]">
            <span className="px-6 py-3 bg-gray-100 rounded text-gray-600 cursor-pointer hover:bg-blue-100 hover:text-blue-600 transition">Donald Trump</span>
            <span className="px-6 py-3 bg-gray-100 rounded text-gray-600 cursor-pointer hover:bg-blue-100 hover:text-blue-600 transition">USA</span>
            <span className="px-6 py-3 bg-gray-100 rounded text-gray-600 cursor-pointer hover:bg-blue-100 hover:text-blue-600 transition">Politics</span>
            <span className="px-6 py-3 bg-gray-100 rounded text-blue-600 border-2 border-blue-400 cursor-pointer transition">2020</span>
          </div>
        </div>

      </div>
    </main>
  );
}