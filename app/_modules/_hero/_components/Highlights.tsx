import { profile } from "@/lib/data";

export default function Highlights() {
  return (
    <ul className="flex flex-wrap gap-2 pt-3 text-xs text-zinc-200">
      {profile.highlights.map((h) => (
        <li key={h} className="rounded-full border border-white/10 bg-white/15 px-3 py-1 text-xl">
          {h}
        </li>
      ))}
    </ul>
  )
}