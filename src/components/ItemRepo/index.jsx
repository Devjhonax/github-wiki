import "./itemRepo.css";

const ItemRepo = ({name, full_name, url, onClick}) => {
  return (
    <div className="itemRepo-conteiner">
      <h3>{name}</h3>
      <p>{full_name}</p>
      <a href={url} target="_blanck">Ver Repositório</a>
      <button className="remover" onClick={onClick}>Remover</button>
      <hr />
    </div>
  );
};

export default ItemRepo;
