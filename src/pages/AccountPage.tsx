import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { User, Package, MapPin, LogIn } from "lucide-react";

const AccountPage = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState<"pedidos" | "dados" | "enderecos">("pedidos");

  if (!loggedIn) {
    return (
      <Layout>
        <div className="container py-12 max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-6 text-center">Entrar ou Cadastrar</h1>
          <div className="space-y-4">
            <div><label className="text-sm font-medium block mb-1">E-mail</label>
              <input type="email" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
            <div><label className="text-sm font-medium block mb-1">Senha</label>
              <input type="password" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
            <button onClick={() => setLoggedIn(true)} className="w-full bg-primary text-primary-foreground py-2.5 rounded-md text-sm font-medium hover:opacity-90 flex items-center justify-center gap-2">
              <LogIn className="h-4 w-4" /> Entrar
            </button>
            <p className="text-center text-sm text-muted-foreground">Não tem conta? <button onClick={() => setLoggedIn(true)} className="underline">Cadastre-se</button></p>
          </div>
        </div>
      </Layout>
    );
  }

  const mockOrders = [
    { id: "#CDA-45123", date: "28/02/2026", status: "Entregue", total: "R$ 187,50" },
    { id: "#CDA-44890", date: "15/02/2026", status: "Em trânsito", total: "R$ 92,30" },
    { id: "#CDA-43201", date: "01/01/2026", status: "Processando", total: "R$ 340,00" },
  ];

  return (
    <Layout>
      <div className="container py-6">
        <h1 className="text-2xl font-bold mb-6">Minha Conta</h1>
        <div className="flex gap-6 flex-col md:flex-row">
          <nav className="md:w-48 flex md:flex-col gap-1">
            {[
              { key: "pedidos" as const, label: "Meus Pedidos", icon: Package },
              { key: "dados" as const, label: "Dados Pessoais", icon: User },
              { key: "enderecos" as const, label: "Endereços", icon: MapPin },
            ].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm rounded-md text-left ${tab === t.key ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            ))}
            <button onClick={() => setLoggedIn(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm rounded-md text-left text-sale hover:bg-secondary mt-2">
              Sair
            </button>
          </nav>

          <div className="flex-1">
            {tab === "pedidos" && (
              <div className="space-y-3">
                {mockOrders.map(o => (
                  <div key={o.id} className="border rounded-md p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{o.id}</p>
                      <p className="text-xs text-muted-foreground">{o.date}</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${o.status === "Entregue" ? "bg-green-100 text-green-800" : o.status === "Em trânsito" ? "bg-blue-100 text-blue-800" : "bg-yellow-100 text-yellow-800"}`}>
                      {o.status}
                    </span>
                    <p className="font-bold text-sm">{o.total}</p>
                  </div>
                ))}
              </div>
            )}
            {tab === "dados" && (
              <div className="max-w-md space-y-4">
                <div><label className="text-sm font-medium block mb-1">Nome</label>
                  <input defaultValue="João Silva" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none" /></div>
                <div><label className="text-sm font-medium block mb-1">E-mail</label>
                  <input defaultValue="joao@email.com" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none" /></div>
                <div><label className="text-sm font-medium block mb-1">CPF</label>
                  <input defaultValue="123.456.789-00" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none" /></div>
                <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-medium hover:opacity-90">Salvar</button>
              </div>
            )}
            {tab === "enderecos" && (
              <div className="space-y-3">
                <div className="border rounded-md p-4">
                  <p className="font-medium text-sm">Casa</p>
                  <p className="text-sm text-muted-foreground">Rua das Artes, 123 — Bela Vista, São Paulo/SP — 01310-100</p>
                </div>
                <button className="border rounded-md px-4 py-2 text-sm hover:bg-secondary">+ Adicionar endereço</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AccountPage;
