export default function Home() {
  return (
    <div>
      {/* Hero 섹션 */}
      <section className="text-center py-20 border-b">
        <h1 className="text-xl md:text-5xl font-bold mb-4">
          안녕하세요
        </h1>
        <p className="text-gray-500 mb-6">
          내 첫 번째 Next.js 페이지입니다.
        </p>
        <button className="bg-black text-white
          px-6 py-2 rounded hover:bg-gray-800">
          시작하기
        </button>
      </section>

      {/* 카드 섹션 */}
      <section className="py-16 px-6">
        <h2 className="text-base md:text-2xl font-bold mb-8">
          Main Content
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="border rounded-lg p-6
            text-center">
            <h3 className="font-bold mb-2">카드 1</h3>
            <p className="text-sm text-gray-500">
              바아ㅏㅏㅏㅏㅏㅏ
            </p>
          </div>
          <div className="border rounded-lg p-6
            text-center">
            <h3 className="font-bold mb-2">카드 2</h3>
            <p className="text-sm text-gray-500">
              아잉
            </p>
          </div>
          <div className="border rounded-lg p-6
            text-center">
            <h3 className="font-bold mb-2">카드 3</h3>
            <p className="text-sm text-gray-500">
              설명을 입력하세요
            </p>
          </div>
          <div className="border rounded-lg p-6 text-center">
            <h4 className="font-bold mb-2">카드44</h4>
            <p className="test-sm text-gray-500">설명 입력 할래말래</p>
          </div>
        </div>
      </section>
    </div>
  );
}