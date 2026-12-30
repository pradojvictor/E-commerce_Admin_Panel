/* eslint-disable @next/next/no-img-element */
import Layout from "@/components/Layout";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return <Layout>
    <div className="text-charcoal flex justify-between items-center">
      <h2 className="text-lg">Bem-vindo, <b>{session?.user?.name}</b></h2>
      <div className="flex bg-sand gap-2 items-center text-charcoal rounded-lg overflow-hidden px-2">
        <img src={session?.user?.image} alt="" className="w-7 h-7 rounded-full" />
        <span className="text-sm font-medium">
          {session?.user?.name}
        </span>
      </div>
    </div>
  </Layout>
}
