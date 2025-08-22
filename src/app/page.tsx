'use client'

import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="bg-amber-50 rounded-2xl text-black p-5">
        <Link href="/testing_area">
          <button>Click Here</button>
        </Link>
      </div>
    </div>
  );
}
