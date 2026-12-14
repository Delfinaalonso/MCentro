/* Materiales Centro — Google Analytics (GA4), instalado vía Google tag
   (contenedor GTM-TLHWD7XR, de la cuenta oficial de Materiales Centro
   en analytics.google.com). */
(function(){
  var GTM_ID = 'GTM-TLHWD7XR';

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
})();
