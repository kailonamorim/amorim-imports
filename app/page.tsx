export default function FutebolStoreLayout() {
  const products = [
    {
      name: "Camisa Real Madrid 25/26",
      price: "R$ 150,00",
      description: "Modelo torcedor com ou sem personalização",
      image:
        "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Camisa Brasil Retrô",
      price: "R$ 170,00",
      description: "Retrô sem personalização",
      image:
        "https://images.unsplash.com/photo-1508098682722-e99c643e7485?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Camisa PSG Home",
      price: "R$ 190,00",
      description: "Retrô com personalização",
      image:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Camisa Flamengo Premium",
      price: "R$ 150,00",
      description: "Modelo torcedor premium",
      image:
        "https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center shadow-2xl shadow-blue-500/30">
              <span className="text-black font-black text-2xl">A</span>
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-widest text-blue-500">
                AMORIM IMPORTS
              </h1>
              <p className="text-xs text-zinc-400 tracking-wide">
                FUTEBOL • ESTILO • PAIXÃO
              </p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-semibold text-zinc-300">
            <a href="#inicio" className="hover:text-blue-500 transition">
              Início
            </a>
            <a href="#produtos" className="hover:text-blue-500 transition">
              Produtos
            </a>
            <a href="#categorias" className="hover:text-blue-500 transition">
              Categorias
            </a>
            <a href="#depoimentos" className="hover:text-blue-500 transition">
              Clientes
            </a>
          </nav>

          <a
            href="https://wa.me/5568999941656"
            target="_blank"
            className="bg-blue-500 text-black px-5 py-2 rounded-xl font-bold hover:scale-105 transition"
          >
            Comprar Agora
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1543357480-c60d40007a3f?q=80&w=1800&auto=format&fit=crop"
          alt="Futebol"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black"></div>

        <div className="absolute top-28 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-full font-bold text-sm animate-pulse z-20 shadow-2xl">
          🔥 PROMOÇÃO LIMITADA • FRETE GRÁTIS ACIMA DE 5 PEÇAS
        </div>

        <div className="relative z-10 max-w-4xl text-center px-6">
          <span className="bg-blue-500 text-black px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest">
            AMORIM IMPORTS
          </span>

          <h2 className="text-5xl md:text-7xl font-black mt-8 leading-tight">
            Loja virtual 100% de camisas de time
          </h2>

          <p className="text-zinc-300 mt-6 text-lg md:text-xl max-w-2xl mx-auto">
            Onde a paixão pelo futebol ganha estilo. Encontre as melhores camisas e represente o seu time do coração.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mt-10">
            <a
              href="#produtos"
              className="bg-blue-500 text-black px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition"
            >
              Ver Coleção
            </a>

            <button className="border border-zinc-700 px-8 py-4 rounded-2xl font-semibold hover:bg-zinc-900 transition">
              Camisas Retrô
            </button>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 border-y border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 px-6">
          {[
            "Frete grátis acima de 5 peças",
            "Qualidade Premium",
            "Pagamento via Pix, Cartão e Parcelamento",
            "Envio com rastreamento",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-black border border-zinc-800 rounded-3xl p-6 text-center"
            >
              <h3 className="font-bold text-lg text-blue-500">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categorias" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-blue-500 uppercase tracking-widest text-sm font-bold">
              Categorias
            </p>
            <h2 className="text-4xl font-black mt-2">
              Escolha sua coleção
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-3 bg-blue-500/10 border border-blue-500/20 rounded-3xl p-6 mb-4 text-center">
            <h3 className="text-2xl font-black text-blue-500">
              ⚡ OFERTA DA SEMANA
            </h3>

            <p className="text-zinc-300 mt-3 text-lg">
              Comprando 5 peças ou mais você ganha frete grátis para todo Brasil.
            </p>
          </div>
          {[
            {
              title: "Europeias",
              image:
                "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "Brasileirão",
              image:
                "https://images.unsplash.com/photo-1486286701208-1d58e9338013?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "Retrô",
              image:
                "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1200&auto=format&fit=crop",
            },
          ].map((category, index) => (
            <div
              key={index}
              className="relative rounded-3xl overflow-hidden h-[420px] group"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>

              <div className="absolute bottom-8 left-8">
                <h3 className="text-3xl font-black">{category.title}</h3>
                <button className="mt-4 bg-blue-500 text-black px-5 py-3 rounded-xl font-bold">
                  Explorar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="produtos" className="py-24 bg-zinc-950 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-blue-500 uppercase tracking-widest text-sm font-bold">
              Mais Vendidas
            </p>
            <h2 className="text-4xl font-black mt-2">
              Camisas em destaque
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-black border border-zinc-800 rounded-3xl overflow-hidden hover:-translate-y-2 transition"
              >
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      MAIS VENDIDO
                    </span>

                    <span className="text-yellow-400 text-sm font-bold">
                      ★ 4.9
                    </span>
                  </div>
                  <h3 className="font-bold text-lg">{product.name}</h3>
                  <p className="text-blue-500 font-black text-2xl mt-2">
                    {product.price}
                  </p>

                  <p className="text-zinc-400 text-sm mt-2">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-red-500 font-bold">
                      Últimas unidades
                    </span>

                    <span className="text-zinc-500">
                      +1.200 vendidos
                    </span>
                  </div>

                  <a
                    href="https://wa.me/5568999941656"
                    target="_blank"
                    className="block w-full mt-5 bg-blue-500 text-center text-black py-3 rounded-xl font-bold hover:scale-[1.02] transition"
                  >
                    Comprar no WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHIPPING INFO */}
      <section className="py-16 px-6 bg-black border-y border-zinc-900">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black text-blue-500">
            Informações de Frete
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-2xl font-black text-white">
                Frete Grátis
              </h3>
              <p className="text-zinc-400 mt-4 text-lg">
                Em compras acima de 5 peças para qualquer lugar do Brasil.
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-2xl font-black text-white">
                Pedido Unitário
              </h3>
              <p className="text-zinc-400 mt-4 text-lg">
                Para 1 peça, o frete fica em média na faixa de R$ 100.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="depoimentos" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-500 uppercase tracking-widest text-sm font-bold">
            Clientes
          </p>

          <h2 className="text-4xl font-black mt-2">
            Quem compra, recomenda.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Lucas",
              text: "Chegou rápido e a qualidade é absurda.",
            },
            {
              name: "Felipe",
              text: "Comprei 3 camisas e todas vieram perfeitas.",
            },
            {
              name: "João",
              text: "Loja muito confiável. Já virei cliente fixo.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8"
            >
              <div className="flex gap-1 text-blue-500 text-xl">★★★★★</div>

              <p className="text-zinc-300 mt-6 leading-relaxed">
                “{item.text}”
              </p>

              <h3 className="mt-6 font-bold text-lg">{item.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-blue-500 rounded-[40px] p-12 md:p-20 text-black text-center">
          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            Entre para o jogo.
          </h2>

          <p className="mt-6 text-lg max-w-2xl mx-auto">
            As melhores camisas nacionais, europeias e retrô para quem vive futebol de verdade.
          </p>

          <a
            href="https://wa.me/5568999941656"
            target="_blank"
            className="inline-block mt-10 bg-black text-white px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition"
          >
            Comprar Agora
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <a
        href="https://wa.me/5568999941656"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-full font-bold shadow-2xl z-50 hover:scale-105 transition"
      >
        WhatsApp
      </a>

      <footer className="border-t border-zinc-900 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-2xl font-black text-blue-500">
              AMORIM IMPORTS
            </h2>
            <p className="text-zinc-500 mt-2 text-sm">
              © 2026 - Todos os direitos reservados.
            </p>
          </div>

          <div className="flex gap-6 text-zinc-400 text-sm">
            <a
              href="https://instagram.com/amorimimportacoes"
              target="_blank"
              className="hover:text-blue-500 transition"
            >
              Instagram
            </a>
            <a href="#" className="hover:text-blue-500 transition">TikTok</a>
            <a
              href="https://wa.me/5568999941656"
              target="_blank"
              className="hover:text-blue-500 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
