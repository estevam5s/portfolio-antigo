// Capa do projeto; sem captura, mostra o ícone sobre um fundo da marca.
const Capa = ({ p, className = "" }) => {
  if (p.capa) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.capa} alt={`Tela de ${p.nome}`} loading="lazy" className={`aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 ${className}`} />;
  }
  return (
    <div className={`grid aspect-[16/10] w-full place-items-center bg-primary/10 dark:bg-primaryDark/10 ${className}`}>
      {p.icone
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={p.icone} alt="" loading="lazy" className="h-24 w-24 rounded-2xl object-contain xs:h-20 xs:w-20" />
        : <span className="px-6 text-center text-2xl font-bold">{p.nome}</span>}
    </div>
  );
};

export default Capa;
