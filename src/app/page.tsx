import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getAllSnippets } from "./actions";
import { notFound } from "next/navigation";

export default async function Home() {
  const allSnippets = await getAllSnippets()
  if (!allSnippets || allSnippets.length === 0) {
    notFound() // ye trigger karega app/not-found.tsx
  }
  return (
    <div>
      <h1 className="text-bold text-2xl">Home</h1>

      <div className=" flex  justify-between flex-col gap-2">
        <h1 className="text-bold text-xl">Snippets</h1>
        <div className="flex flex-col gap-2">
          {allSnippets?.map((snippet: {
            id: number;
            title: string;
            code: string;
          }) => (
            <div
              key={snippet.id}
              className="flex justify-between items-center gap-2 bg-amber-100 shadow-2xl p-4"
            >
              <div className="flex flex-col gap-2">
                <p>{snippet.title}</p>
                <p>{snippet.code}</p>
              </div>

              <div className="flex gap-2">
                <Link href={`/snippet/${snippet.id}`}><Button>View</Button></Link>

              </div>
            </div>
          ))}
        </div>
        <Link href='/snippet/new'><Button className="cursor-pointer">New</Button></Link>
      </div>
    </div>
  );
}
