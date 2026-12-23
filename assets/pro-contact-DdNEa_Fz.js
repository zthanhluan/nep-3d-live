var e=`vuthanhluandt02@gmail.com`,t=[{slug:`penthouse-hoang-hon`,title:`Penthouse Hoàng Hôn`,description:`Không gian tiếp khách và bàn ăn mở. Gỗ ấm và ánh chiều làm nổi bật từng góc nhìn.`,alt:`Ảnh phối cảnh mẫu Penthouse Hoàng Hôn trong Nếp 3D`,image:`./pro/penthouse-hoang-hon.webp`,mood:`Không gian mở`},{slug:`suite-nghi-duong`,title:`Suite Nghỉ Dưỡng`,description:`Phòng ngủ có góc thư giãn, tông màu dịu và nhiều lớp vật liệu ấm.`,alt:`Ảnh phối cảnh mẫu Suite Nghỉ Dưỡng trong Nếp 3D`,image:`./pro/suite-nghi-duong.webp`,mood:`Nghỉ ngơi`}];function n(){let n=document.createElement(`dialog`);n.id=`nep-contact`,n.setAttribute(`aria-labelledby`,`nep-contact-title`),n.setAttribute(`aria-describedby`,`nep-contact-help`),n.innerHTML=`
    <div class="contact-heading">
      <h2 id="nep-contact-title">Yêu cầu mở khóa</h2>
      <button type="button" data-contact-close autofocus>Đóng</button>
    </div>
    <p id="nep-contact-help">Sao chép thông tin bên dưới hoặc mở ứng dụng email. Nếp 3D không tự gửi thư.</p>
    <label for="nep-contact-room">Mẫu muốn mở</label>
    <select id="nep-contact-room"><option value="">Chọn mẫu (không bắt buộc)</option></select>
    <label for="nep-contact-email">Địa chỉ email</label>
    <div class="contact-email-row">
      <input id="nep-contact-email" type="text" readonly>
      <button type="button" data-contact-copy="email">Sao chép email</button>
    </div>
    <label for="nep-contact-subject">Tiêu đề thư</label>
    <input id="nep-contact-subject" type="text" readonly>
    <label for="nep-contact-body">Nội dung thư</label>
    <textarea id="nep-contact-body" rows="4" readonly></textarea>
    <div class="contact-actions">
      <button type="button" data-contact-copy="draft">Sao chép mẫu thư</button>
      <a data-contact-mail>Mở ứng dụng email</a>
    </div>
    <p class="contact-status" role="status" aria-live="polite"></p>
    <p class="contact-note">Nếu chưa cài ứng dụng email, bạn có thể nhấn giữ để chép từng ô rồi dán vào Gmail hoặc dịch vụ email bạn dùng.</p>`;let r=e=>n.querySelector(e),i=r(`#nep-contact-room`),a=r(`#nep-contact-email`),o=r(`#nep-contact-subject`),s=r(`#nep-contact-body`),c=r(`.contact-status`),l=r(`[data-contact-mail]`),u=r(`[data-contact-close]`),d,f=0;for(let e of t)i.add(new Option(e.title,e.slug));a.value=e;function p(){let n=function(n){let r=t.find(e=>e.slug===n),i=`Yêu cầu mở khóa mẫu Nếp 3D Pro`+(r?` – `+r.title:``),a=`Chào Nếp 3D,

Mình muốn xin mã mở khóa mẫu `+(r?.title??`[tên mẫu]`)+`. Bạn cho mình biết cách nhận mã nhé. Cảm ơn!`;return{subject:i,body:a,mailto:`mailto:`+e+`?subject=`+encodeURIComponent(i)+`&body=`+encodeURIComponent(a.replace(/\n/g,`\r
`))}}(i.value);o.value=n.subject,s.value=n.body,l.href=n.mailto,c.textContent=``,f++}return i.addEventListener(`change`,p),u.addEventListener(`click`,()=>n.close()),n.addEventListener(`close`,()=>{f++,d?.focus()}),n.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-contact-copy]`);if(!t)return;let r=t.dataset.contactCopy===`email`,i=r?a.value:`Tiêu đề: `+o.value+`

`+s.value,l=++f;try{if(typeof navigator.clipboard?.writeText!=`function`)throw Error(`Clipboard unavailable`);await navigator.clipboard.writeText(i),l===f&&n.open&&(c.textContent=r?`Đã sao chép địa chỉ email.`:`Đã sao chép tiêu đề và nội dung thư.`)}catch{if(l!==f||!n.open)return;let e=r?a:s;e.focus(),e.select(),c.textContent=r?`Không tự sao chép được. Nhấn giữ địa chỉ rồi chọn Sao chép.`:`Không tự sao chép được. Nhấn giữ để chép nội dung rồi chép riêng tiêu đề ở ô phía trên.`}}),document.body.append(n),e=>{if(typeof n.showModal!=`function`)return!1;d=e,i.value=e.dataset.contactRoom||``,p();try{return n.open||n.showModal(),!0}catch{return!1}}}var r;typeof document<`u`&&document.addEventListener(`click`,e=>{let t=e.target.closest(`a[data-pro-contact]`);!t||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||(r??=n(),r(t)&&e.preventDefault())});export{t as n,e as t};