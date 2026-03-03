import { useState } from "react";

const Newsletter = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && agreed) setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="bg-secondary py-12">
        <div className="container text-center">
          <p className="text-lg font-semibold">✓ Inscrição realizada com sucesso!</p>
          <p className="text-sm text-muted-foreground mt-1">Fique de olho no seu e-mail.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-secondary py-12">
      <div className="container max-w-xl text-center">
        <h2 className="text-xl font-bold mb-2">Receba novidades e ofertas</h2>
        <p className="text-sm text-muted-foreground mb-6">Cadastre-se e ganhe 10% OFF na primeira compra.</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Seu nome"
              className="flex-1 px-4 py-2.5 text-sm border rounded-md bg-background outline-none focus:ring-2 focus:ring-ring" required />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Seu e-mail"
              className="flex-1 px-4 py-2.5 text-sm border rounded-md bg-background outline-none focus:ring-2 focus:ring-ring" required />
          </div>
          <label className="flex items-start gap-2 text-xs text-muted-foreground cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5" required />
            Concordo em receber comunicações da Casa da Arte e aceito os termos de uso.
          </label>
          <button type="submit" className="bg-primary text-primary-foreground px-8 py-2.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
            Inscrever-se
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
