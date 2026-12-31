export function DocumentsGallery() {
  return (
    <section className="py-16 sm:py-20 bg-[#f8f9fb] relative overflow-hidden border-t border-[#e0e5eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#066bef]/30 bg-[#066bef]/5 backdrop-blur-md mb-6">
            <div className="w-2 h-2 rounded-full bg-[#066bef] animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest text-[#066bef] font-semibold">
              Documentos que Emitimos
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#1d283a] mb-4 text-balance">
            Alvarás e certidões{" "}
            <span className="text-[#066bef]">aprovados junto à prefeitura</span>
          </h1>

          <p className="text-[#5a687c] text-lg max-w-xl mx-auto">
            Conheça cada tipo de alvará, para que serve e como conduzimos o processo na Prefeitura de Goiânia.
          </p>
        </div>
      </div>
    </section>
  )
}
