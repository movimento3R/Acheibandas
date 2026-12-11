import Link from "next/link";
export default function Cadastro() {
 return <main className="form-page"><Link className="brand" href="/">ACHEI<span>BANDAS</span></Link><div className="form-card">
  <span className="eyebrow">FAÇA PARTE DO CATÁLOGO</span><h1>Cadastre sua banda</h1><p>Preencha seus dados para enviar seu perfil para análise da equipe AcheiBandas.</p>
  <form action="#" onSubmit={undefined}>
   <label>Nome artístico<input required placeholder="Nome da banda ou artista"/></label>
   <label>Nome do responsável<input required placeholder="Seu nome"/></label>
   <div className="two"><label>E-mail<input type="email" required placeholder="voce@email.com"/></label><label>WhatsApp<input required placeholder="(11) 99999-9999"/></label></div>
   <div className="two"><label>Cidade<input required placeholder="Sua cidade"/></label><label>Estado<select defaultValue=""><option value="" disabled>UF</option>{["SP","RJ","MG","PR","SC","RS","ES","BA","GO","DF","PE","CE","AM","PA","MT","MS","PB","RN","AL","SE","PI","MA","TO","RO","AC","AP","RR"].map(s=><option key={s}>{s}</option>)}</select></label></div>
   <label>Estilo musical<input placeholder="Ex.: Pop rock, sertanejo, MPB"/></label>
   <label>Link de vídeo (YouTube)<input type="url" placeholder="https://youtube.com/..."/></label>
   <label>Conte um pouco sobre o trabalho<textarea rows={4} placeholder="Release, repertório, experiência e formatos de show..."/></label>
   <button className="button primary" type="button">Enviar cadastro (em breve)</button>
   <small className="form-note">Nesta primeira versão, o formulário é demonstrativo. A integração para salvar e enviar cadastros será ativada na próxima etapa.</small>
  </form>
 </div></main>;
}