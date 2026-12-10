/* Materiales Centro — Google Analytics (GA4).
   Reemplazar GA_ID por el ID de medición real (formato G-XXXXXXXXXX)
   apenas lo tengamos; mientras sea el valor de placeholder, no se carga nada. */
(function(){
  var GA_ID = 'G-XXXXXXXXXX';
  if(GA_ID.indexOf('XXXXXXXXXX') !== -1) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
