const config={whatsapp:'',instagram:'https://www.instagram.com/pkd.pe/',linkedin:'https://www.linkedin.com/company/pkd-international-s-a/home/',endpoint:''};
for(const a of document.querySelectorAll('[data-channel]')){
 const url=config[a.dataset.channel];
 if(url){a.href=url;a.target='_blank';a.rel='noopener'}
 else{a.setAttribute('aria-disabled','true');a.title='Enlace pendiente de confirmación'}
}
const form=$('form'),notice=$('#notice'),params=new URLSearchParams(location.search);
const chosen=firmas.find(f=>f.id===params.get('marca'));
if(chosen)form.elements.mensaje.value='Me gustaría solicitar '+(params.get('tipo')==='cotizacion'?'una cotización':'asesoramiento')+' sobre '+chosen.name+'. ';
if(!config.endpoint){
 notice.textContent='Para consultas, escríbenos a info@pkd.pe. El envío directo está pendiente de activación.';
 form.querySelector('button').disabled=true;
}
form.onsubmit=async e=>{
 e.preventDefault();
 if(!config.endpoint)return;
 const send=form.querySelector('button');send.disabled=true;
 try{
 const response=await fetch(config.endpoint,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});
 if(!response.ok)throw Error();
 notice.textContent='Gracias. Recibimos tu consulta.';form.reset();
 }catch{notice.textContent='No se pudo enviar tu consulta. Escríbenos a info@pkd.pe.'}
 finally{send.disabled=false}
};
