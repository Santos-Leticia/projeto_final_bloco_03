function Footer() {
  let data = new Date().getFullYear();

  return (
    <>
      <div className="w-full flex justify-center py-4 bg-red-900 text-white">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-bold">
            Loja de roupas | Copyright: {data}
          </p>
          <div className="flex gap-2">
            <span className="text-white">
              Feito com 💖 por Letícia Oliveira
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
