/**
 * ชั้นตกแต่งใบไม้ลอย/แกว่งเบา ๆ สำหรับธีมธรรมชาติ (ตกแต่งล้วน ไม่โต้ตอบ)
 */

function Leaf({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C7 4 3 8 3 14c0 4 3 8 9 8 0-6 0-10 0-10 0 0 4 4 4 8 4-3 5-8 5-12 0-3-2-5-4-5-2 0-3 1-5 1-2 0-4-1 0-2z" />
    </svg>
  );
}

export function FloatingLeaves() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* ใบใหญ่มุมบนขวา แกว่งช้า ๆ */}
      <div className="leaf float-slow absolute -right-4 top-6 origin-bottom text-fern/25">
        <Leaf className="h-28 w-28 rotate-[20deg]" />
      </div>
      {/* ใบมุมล่างซ้าย */}
      <div
        className="leaf float-slow absolute -left-6 bottom-2 origin-top text-moss/20"
        style={{ animationDelay: "1.5s", animationDuration: "7.5s" }}
      >
        <Leaf className="h-24 w-24 -rotate-[35deg]" />
      </div>

      {/* ใบเล็กลอยลงช้า ๆ */}
      <div
        className="leaf absolute left-[18%] top-0 text-sage/40"
        style={{ animation: "leaf-fall 13s linear infinite" }}
      >
        <Leaf className="h-5 w-5" />
      </div>
      <div
        className="leaf absolute left-[55%] top-0 text-fern/30"
        style={{ animation: "leaf-fall 17s linear 4s infinite" }}
      >
        <Leaf className="h-4 w-4" />
      </div>
      <div
        className="leaf absolute left-[78%] top-0 text-sage/35"
        style={{ animation: "leaf-fall 15s linear 8s infinite" }}
      >
        <Leaf className="h-6 w-6" />
      </div>
    </div>
  );
}
