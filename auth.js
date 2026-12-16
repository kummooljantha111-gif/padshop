// PadShop — ระบบสมาชิกและรูปโปรไฟล์ส่วนตัว
(async function () {
  let client;
  const el = id => document.getElementById(id);
  const show = html => modal(html);
  function loginForm(register = false) {
    const title = register ? "สมัครสมาชิก" : "เข้าสู่ระบบ";
    show(`
      <h2>${title}</h2>
      <form id="authForm">
        <p>อีเมล</p>
        <input id="authEmail" type="email" placeholder="กรอกอีเมล" autocomplete="email" required>
        <p>รหัสผ่าน</p>
        <input id="authPassword" type="password" placeholder="กรอกรหัสผ่าน"
          autocomplete="${register ? 'new-password' : 'current-password'}"
          ${register ? 'minlength="8"' : ''} required>
        <p id="authMessage" role="status"></p>
        <button type="submit">${title}</button>
      </form>
      <button id="switchAuth" style="margin-top:15px;background:#eee;color:#333">
        ${register ? "มีบัญชีแล้ว เข้าสู่ระบบ" : "สมัครสมาชิกใหม่"}
      </button>`);
    const toggle = el("switchAuth"), status = el("authMessage");
    toggle.onclick = () => loginForm(!register);
    el("authForm").onsubmit = async function(event) {
      event.preventDefault();
      const button = this.querySelector("button");
      if (button.disabled) return;
      const email = el("authEmail").value.trim(), password = el("authPassword").value;
      button.disabled = toggle.disabled = true;
      status.textContent = "กำลังดำเนินการ...";
      try {
        const result = register
          ? await client.auth.signUp({email, password, options:{
              emailRedirectTo:"https://kummooljantha111-gif.github.io/padshop/"
            }})
          : await client.auth.signInWithPassword({email,password});
        if (result.error) status.textContent = result.error.message;
        else if (!result.data.session) status.textContent = "กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี";
        else if (this.isConnected) await openProfile();
      } catch {
        status.textContent = "เชื่อมต่อไม่ได้ กรุณาลองใหม่";
      } finally {
        button.disabled = toggle.disabled = false;
      }
    };
  }

  function picture(blob) {
    return new Promise((resolve,reject)=>{
      const img = new Image(), url = URL.createObjectURL(blob);
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
      img.src = url;
    });
  }

  async function square(file) {
    const img = await picture(file);
    const w = img.naturalWidth, h = img.naturalHeight, side = Math.min(w,h);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = Math.min(side,512);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,(w-side)/2,(h-side)/2,side,side,0,0,canvas.width,canvas.height);
    return new Promise((resolve,reject)=>canvas.toBlob(
      blob=>blob ? resolve(blob) : reject(new Error("encode")), "image/jpeg",0.88));
  }

  async function openProfile() {
    const {data,error} = await client.auth.getUser();
    if (error || !data.user) return loginForm();
    const user = data.user;
    const fields = "display_name,avatar_url";
    const result = await client.from("profiles").select(fields).eq("id",user.id).maybeSingle();
    show(`
      <section style="max-height:72dvh;overflow:auto;color:#222">
        <h2>โปรไฟล์ของฉัน</h2>
        <div style="display:flex;align-items:center;gap:14px;margin:12px 0">
          <div id="photoBox" style="width:84px;height:84px;flex:none;overflow:hidden;border-radius:50%;background:#fff0ed;color:#cf4137;display:grid;place-items:center;font-size:30px;border:2px solid #ffcfc9"></div>
          <div>
            <button type="button" id="pickPhoto" style="padding:10px 14px;background:#fff0ed;color:#b53128">เลือกรูป</button>
            <div style="font-size:12px;color:#666;margin-top:5px">JPG, PNG, WebP<br>ไม่เกิน 5 MB</div>
          </div>
          <input id="photoFile" type="file" accept="image/jpeg,image/png,image/webp" style="display:none">
        </div>
        <p id="memberEmail" style="overflow-wrap:anywhere"></p>
        <label for="memberName">ชื่อโปรไฟล์</label>
        <input id="memberName" maxlength="80" placeholder="กรอกชื่อของคุณ">
        <p id="authMessage" role="status" style="font-size:14px"></p>
        <button id="saveMember">บันทึกโปรไฟล์</button>
        <button id="logoutMember" style="margin-top:10px;background:#333;color:white">ออกจากระบบ</button>
      </section>`);
    const box = el("photoBox"), pick = el("pickPhoto"), file = el("photoFile");
    const save = el("saveMember"), logout = el("logoutMember"), name = el("memberName");
    const status = el("authMessage");
    const bucket = client.storage.from("avatars");
    const path = user.id + "/avatar.jpg";
    let row = result.data, pending = null, revision = 0;
    el("memberEmail").textContent = user.email;
    name.value = row?.display_name || "";
    box.textContent = Array.from(name.value || user.email || "ฉ")[0].toUpperCase();
    function busy(on) {
      save.disabled = pick.disabled = name.disabled = on || !!result.error;
      logout.disabled = on;
    }
    function display(img) {
      img.alt = "รูปโปรไฟล์";
      img.style.cssText = "display:block;width:100%;height:100%;object-fit:cover;position:static";
      box.replaceChildren(img);
      pick.textContent = "เปลี่ยนรูป";
    }
    if (result.error) {
      busy(false);
      status.textContent = "โหลดโปรไฟล์ไม่ได้ กรุณาเปิดใหม่";
    } else if (row?.avatar_url === path) {
      bucket.download(path).then(async res=>{
        if (res.error) throw res.error;
        const image = await picture(res.data);
        if (!revision) display(image);
      }).catch(()=>{if (!revision) status.textContent = "โหลดรูปไม่ได้ กรุณาเปิดใหม่";});
    }
    pick.onclick = () => file.click();
    file.onchange = async () => {
      const chosen = file.files[0];
      file.value = "";
      if (!chosen) return;
      if (!["image/jpeg","image/png","image/webp"].includes(chosen.type) ||
          chosen.size > 5*1024*1024) {
        status.textContent = "เลือกรูป JPG, PNG หรือ WebP ไม่เกิน 5 MB";
        return;
      }
      busy(true);
      status.textContent = "กำลังเตรียมรูป...";
      try {
        const blob = await square(chosen);
        const preview = await picture(blob);
        revision++;
        pending = blob;
        display(preview);
        status.textContent = "รูปตัวอย่าง กดบันทึกโปรไฟล์เพื่อใช้รูปนี้";
      } catch {
        status.textContent = "อ่านรูปนี้ไม่ได้ ลองเลือกรูปอื่นค่ะ";
      } finally { busy(false); }
    };
    save.onclick = async () => {
      const display_name = name.value.trim();
      if (!display_name) {status.textContent = "กรุณากรอกชื่อโปรไฟล์"; return;}
      busy(true);
      const patch = {display_name};
      status.textContent = "กำลังบันทึก...";
      try {
        if (pending) {
          const upload = await bucket.upload(path,pending,{
            upsert:true,contentType:"image/jpeg",cacheControl:"0"
          });
          if (upload.error) {status.textContent = "อัปโหลดรูปไม่ได้ กรุณาลองใหม่"; return;}
          patch.avatar_url = path;
        }
        const profiles = client.from("profiles");
        const query = row ? profiles.update(patch).eq("id",user.id)
                          : profiles.insert({id:user.id,...patch});
        const saved = await query.select(fields).single();
        if (saved.error) {
          status.textContent = pending ? "อัปโหลดรูปแล้ว แต่บันทึกข้อมูลไม่ได้ ลองกดบันทึกอีกครั้ง" : "บันทึกไม่สำเร็จ กรุณาลองใหม่";
          return;
        }
        row = saved.data;
        pending = null;
        status.textContent = "บันทึกโปรไฟล์ออนไลน์แล้ว";
      } catch {status.textContent = "กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่";}
      finally {busy(false);}
    };
    logout.onclick = async () => {
      busy(true);
      try {
        const out = await client.auth.signOut({scope:"local"});
        if (out.error) throw out.error;
        loginForm();
      } catch {status.textContent = "ออกจากระบบไม่สำเร็จ"; busy(false);}
    };
  }
  try {
    const response = await fetch("./padshop-config.txt",{cache:"no-store"});
    if (!response.ok) throw new Error("Missing config");
    const [url,key] = (await response.text()).trim().split(/\r?\n/).map(v=>v.trim());
    if (!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(url) ||
        !key?.startsWith("sb_publishable_")) throw new Error("Invalid config");
    const {createClient} = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    client = createClient(url,key);
    window.profile = openProfile;
    client.auth.onAuthStateChange((event,session)=>{
      const badge = document.querySelector(".badge");
      if (badge) {
        badge.textContent = session ? "สมาชิก" : "เข้าสู่ระบบ";
        badge.onclick = openProfile;
        badge.style.cursor = "pointer";
      }
    });
  } catch {console.warn("PadShop: ยังเชื่อมต่อระบบสมาชิกไม่ได้");}
})();
