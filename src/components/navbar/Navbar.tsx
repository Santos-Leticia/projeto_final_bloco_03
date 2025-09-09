function Navbar() {
  return (
    <>
      <div className="w-full flex justify-center py-4 bg-red-900 text-white">
        <div className="container flex justify-between text-lg">
          <p>Loja de roupas</p>
          <div className="flex gap-4">
            <p>Lista Categorias</p>
            <p>Cadastrar Categorias</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
