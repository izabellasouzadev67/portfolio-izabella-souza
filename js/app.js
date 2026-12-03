const { useState, useEffect } = React;

const Card = (props) => {
  // NOVO: cada card tem a sua gaveta
  const chave = "curtidas-" + props.titulo;
  // NOVO: começa com o que está guardado
  const [curtidas, setCurtidas] = useState(Number(localStorage.getItem(chave)));

  // NOVO: guarda toda vez que a curtida muda
  useEffect(() => {
    localStorage.setItem(chave, curtidas);
  }, [curtidas]);

  return (
    <section className="card">
      <h2>{props.titulo}</h2>
      <p>{props.descricao}</p>
      <button onClick={() => setCurtidas(curtidas + 1)}>
        ❤ {curtidas}
      </button>
    </section>
  );
};

const App = () => {
  const [projetos, setProjetos] = useState([]);
  const [filtro, setFiltro] = useState("Todos");

  useEffect(() => {
    fetch("projetos.json")
      .then((resposta) => resposta.json())
      .then((dados) => setProjetos(dados));
  }, []);

  if (projetos.length === 0) {
    return <main><p>Carregando projetos...</p></main>;
  }

  let visiveis = projetos;
  if (filtro !== "Todos") {
    visiveis = projetos.filter((p) => p.categoria === filtro);
  }

  return (
    <main>
      <h1>Meus projetos em React</h1>
      <button onClick={() => setFiltro("Todos")}>Todos</button>
      <button onClick={() => setFiltro("Pessoal")}>Pessoal</button>
      <button onClick={() => setFiltro("Estudo")}>Estudo</button>
      <p>{visiveis.length} projetos</p>
      {visiveis.map((projeto) => (
        <Card
          key={projeto.titulo}
          titulo={projeto.titulo}
          descricao={projeto.descricao}
        />
      ))}
    </main>
  );
};

const raiz = ReactDOM.createRoot(document.querySelector("#raiz"));
raiz.render(<App />);