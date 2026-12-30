/* eslint-disable @next/next/no-img-element */
import Layout from "@/components/Layout";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const { data: session } = useSession();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('/api/products').then(res => setProducts(res.data));
    axios.get('/api/categories').then(res => setCategories(res.data));
  }, []);

  const totalRevenue = products.reduce((sum, p) => sum + (p.price || 0), 0);

  return <Layout>
    <div className="text-charcoal flex justify-between items-center mb-6">
      <h2 className="text-xl font-semibold">Bem-vindo, <b>{session?.user?.name}</b></h2>
      <div className="flex bg-sand gap-2 items-center text-charcoal rounded-lg overflow-hidden px-3 py-1.5">
        <img src={session?.user?.image} alt="" className="w-7 h-7 rounded-full" />
        <span className="text-sm font-medium">
          {session?.user?.name}
        </span>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-white rounded-xl p-5 border border-sand">
        <div className="flex items-center justify-between mb-3">
          <span className="text-warmGray text-sm font-medium">Produtos</span>
          <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gold">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-charcoal">{products.length}</p>
        <p className="text-warmGray text-xs mt-1">cadastrados</p>
      </div>

      <div className="bg-white rounded-xl p-5 border border-sand">
        <div className="flex items-center justify-between mb-3">
          <span className="text-warmGray text-sm font-medium">Categorias</span>
          <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gold">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-charcoal">{categories.length}</p>
        <p className="text-warmGray text-xs mt-1">ativas</p>
      </div>

      <div className="bg-white rounded-xl p-5 border border-sand">
        <div className="flex items-center justify-between mb-3">
          <span className="text-warmGray text-sm font-medium">Pedidos</span>
          <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gold">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-charcoal">147</p>
        <p className="text-warmGray text-xs mt-1">este mês</p>
      </div>

      <div className="bg-white rounded-xl p-5 border border-sand">
        <div className="flex items-center justify-between mb-3">
          <span className="text-warmGray text-sm font-medium">Faturamento</span>
          <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gold">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-charcoal">R$ 48.5k</p>
        <p className="text-warmGray text-xs mt-1">este mês</p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl p-5 border border-sand">
        <h3 className="text-charcoal font-semibold mb-4">Últimos produtos</h3>
        <div className="space-y-3">
          {products.slice(0, 5).map(p => (
            <div key={p._id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-ivory transition-colors">
              <div className="w-10 h-10 bg-sand rounded-lg overflow-hidden flex-shrink-0">
                {p.images?.[0] && <img src={p.images[0]} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-charcoal text-sm font-medium truncate">{p.title}</p>
                <p className="text-warmGray text-xs">R$ {p.price?.toLocaleString('pt-BR')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 border border-sand">
        <h3 className="text-charcoal font-semibold mb-4">Resumo de vendas</h3>
        <div className="space-y-4">
          {[
            { label: 'Notebooks', value: 42, pct: 35 },
            { label: 'Smartphones', value: 38, pct: 30 },
            { label: 'Fones', value: 27, pct: 22 },
            { label: 'Tablets', value: 18, pct: 15 },
            { label: 'Smartwatches', value: 12, pct: 10 },
          ].map(item => (
            <div key={item.label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-charcoal font-medium">{item.label}</span>
                <span className="text-warmGray">{item.value} vendas</span>
              </div>
              <div className="w-full bg-sand rounded-full h-2">
                <div className="bg-gold rounded-full h-2 transition-all" style={{ width: `${item.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </Layout>
}
