(() => {
  'use strict';
  const form = document.querySelector('#lead-form');
  const picker = document.querySelector('#images');
  const previews = document.querySelector('#thumbs');
  const warning = document.querySelector('#file-alert');
  const error = document.querySelector('#lead-error');
  const submit = document.querySelector('#send');
  const success = document.querySelector('#received');
  const pictures = [];
  let processing = false;
  let sending = false;
  const analytics = (method, value) => {
    try { return window.CritAnalytics?.[method]?.(value); }
    catch { return null; }
  };
  function lock() {
    submit.disabled = sending || processing;
    picker.disabled = submit.disabled;
    for (const button of previews.querySelectorAll('button')) button.disabled = submit.disabled;
    submit.textContent = sending ? 'Sending…' : processing ? 'Preparing photos…' : 'Send quote request →';
  }
  function draw() {
    previews.replaceChildren();
    pictures.forEach((photo, i) => {
      const card = document.createElement('div');
      const thumbnail = new Image();
      thumbnail.src = photo.url;
      thumbnail.alt = 'Attached photo ' + (i+1);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove photo ' + (i+1));
      remove.addEventListener('click', () => {
        URL.revokeObjectURL(photo.url);
        pictures.splice(i,1);
        warning.textContent = '';
        draw();
        picker.focus();
      });
      card.append(thumbnail,remove);
      previews.append(card);
    });
  }
  // Re-encode locally so large phone photos fit in one request. Never submit
  // filenames, EXIF data or an unprocessed original if decoding fails.
  async function prepare(file) {
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error('Choose a JPG, PNG or WebP image.');
    if (!file.size || file.size > 15000000) throw Error('Choose an image up to 15 MB.');
    const original = URL.createObjectURL(file);
    const img = new Image();
    try {
      img.src = original;
      await img.decode();
      const canvas = document.createElement('canvas');
      const ratio = Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
      canvas.width = Math.max(1,Math.round(img.naturalWidth*ratio));
      canvas.height = Math.max(1,Math.round(img.naturalHeight*ratio));
      const ctx = canvas.getContext('2d',{alpha:false});
      ctx.fillStyle = '#fff';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      for (const quality of [.84,.69,.5,.36]) {
        const blob = await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
        if (blob && blob.size <= 1200000 && blob.size > 0) return blob;
      }
      throw Error();
    } catch {
      throw Error('This image could not be prepared. Try another JPG, PNG or WebP.');
    } finally { URL.revokeObjectURL(original); }
  }
  picker.addEventListener('change', async () => {
    const files = Array.from(picker.files);
    picker.value = '';
    warning.textContent = '';
    if (pictures.length + files.length > 3) {
      warning.textContent = 'No new photos added. Select up to three photos in total.';
      return;
    }
    processing = true;
    lock();
    try {
      for (const file of files) {
        try {
          const blob = await prepare(file);
          pictures.push({blob,url:URL.createObjectURL(blob)});
        } catch (e) { warning.textContent = 'Photo skipped. ' + e.message; }
      }
      draw();
    } finally { processing = false; lock(); }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (processing || sending) return;
    error.textContent = '';
    const body = new FormData(form);
    if (body.get('phone').replace(/\D/g,'').length < 7) {
      error.textContent = 'Enter a phone number with at least seven digits.';
      form.elements.phone.focus();
      return;
    }
    sending = true;
    lock();
    const source = analytics('attribution');
    if (source) {
      body.set('utmSource',source.source);
      body.set('utmMedium',source.medium);
      if (source.campaign) body.set('utmCampaign',source.campaign);
      body.set('landingPage',source.landing_page);
    }
    pictures.forEach(({blob},i)=>body.append('photos',blob,'room-'+(i+1)+'.jpg'));
    analytics('track','quote_submit');
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),45000);
    try {
      const response = await fetch('https://app.critlv.com/api/leads',{
        method:'POST',credentials:'omit',body,signal:controller.signal,referrerPolicy:location.origin==='https://app.critlv.com'?'strict-origin':'no-referrer'
      });
      const result = await response.json().catch(()=>null);
      if (response.status !== 201 || !result?.id) {
        error.textContent = (response.status < 500 && typeof result?.error==='string') ? result.error :
          'We couldn’t confirm your request. Please call (754) 348-0736 or try again.';
      } else {
        analytics('leadConfirmed',{ok:true});
        pictures.splice(0).forEach(p=>URL.revokeObjectURL(p.url));
        draw();
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
        success.scrollIntoView({block:'center'});
        return;
      }
    } catch {
      error.textContent = 'We couldn’t confirm delivery. Your details are still here. Call (754) 348-0736 to check or retry.';
    } finally { clearTimeout(timeout); }
    sending = false;
    lock();
    error.focus();
  });
  lock();
})();
