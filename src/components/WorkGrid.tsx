'use client'

const placeholderWorks = [
  { id: 1, title: 'Project One', category: 'Branding', aspect: 'aspect-[4/5]' },
  { id: 2, title: 'Project Two', category: 'Digital', aspect: 'aspect-[3/4]' },
  { id: 3, title: 'Project Three', category: 'Art Direction', aspect: 'aspect-square' },
  { id: 4, title: 'Project Four', category: 'Identity', aspect: 'aspect-[5/4]' },
  { id: 5, title: 'Project Five', category: 'Motion', aspect: 'aspect-[4/6]' },
  { id: 6, title: 'Project Six', category: 'Editorial', aspect: 'aspect-[6/4]' },
]

export default function WorkGrid() {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 md:gap-8">
      {placeholderWorks.map((item) => (
        <article
          key={item.id}
          className="break-inside-avoid mb-6 md:mb-8"
        >
          <a
            href="#"
            className="group block relative w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2"
            aria-label={`${item.title} 보기`}
          >
            {/* 이미지 영역 - 호버 시 미세 확대, creative-ida처럼 이미지 강조 */}
            <div className={`relative w-full ${item.aspect} overflow-hidden bg-current/5 dark:bg-current/10`}>
              {/* 이미지: 그룹 호버 시 미세 확대(scale) */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-105"
                style={{
                  backgroundImage: `url(https://picsum.photos/600/800?random=${item.id})`,
                }}
              />

              {/* 호버 시 중앙에 제목만 표시 - 짙은 오버레이로 가독성 확보 */}
              <div className="absolute inset-0 flex items-center justify-center bg-pure-black/0 group-hover:bg-pure-black/35 dark:group-hover:bg-pure-black/50 transition-all duration-300">
                <span className="font-display font-bold text-pure-white text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-4 drop-shadow-md">
                  {item.title}
                </span>
              </div>
            </div>
          </a>
          <p className="font-sans text-sm text-current/60 mt-3 pl-0.5">
            {item.category}
          </p>
        </article>
      ))}
    </div>
  )
}
