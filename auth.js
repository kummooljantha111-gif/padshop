// PadShop - ระบบสมาชิกออนไลน์
(async function () {
  let client;

  const show = (html) => modal(html);

  function message(text) {
    const box = document.getElementById("authMessage");
    if (box) box.textContent = text;
  }

  function loginForm(register = false) {
    show(`
      <h2>${register ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}</h2>
      <form id="authForm">
        <p>อีเมล</p>
        <input id="authEmail" type="email"
          placeholder="กรอกอีเมล"
          autocomplete="email" required>
        <p>รหัสผ่าน</p>
        <input id="authPassword" type="password"
          placeholder="กรอกรหัสผ่าน"
          autocomplete="${register ? "new-password" : "current-password"}"
          ${register ? 'minlength="8"' : ""} required>
        <p id="authMessage"></p>
        <button type="submit">
          ${register ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
        </button>
      </form>
      <button id="switchAuth"
        style="margin-top:15px;background:#eee;color:#333">
        ${register ? "มีบัญชีแล้ว เข้าสู่ระบบ" : "สมัครสมาชิกใหม่"}
      </button>
    `);

    document.getElementById("switchAuth").onclick =
      () => loginForm(!register);

    document.getElementById("authForm").onsubmit =
      async function (event) {
        event.preventDefault();

        const email = document.getElementById(
          "authEmail"
        ).value.trim();

        const password = document.getElementById(
          "authPassword"
        ).value;

        const button = this.querySelector("button");
        button.disabled = true;
        message("กำลังดำเนินการ...");

        try {
          const result = register
            ? await client.auth.signUp({ email, password ,options: { emailRedirectTo: "https://kummooljantha111-gif.github.io/padshop/" },})
            : await client.auth.signInWithPassword({
                email, password
              });

          if (result.error) {
            message(result.error.message);
            return;
          }

          if (!result.data.session) {
            message("กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี");
            return;
          }

          await openProfile();
        } optionsns (error) {
          message("เชื่อมต่อไม่ได้ กรุณาลองใหม่");
        } finally {
          button.disabled = false;
        }
      };
  }

  async function openProfile() {
    if (!client) {
      show("<h2>ยังไม่ได้เชื่อมต่อฐานข้อมูล</h2>");
      return;
    }

    const { data, error } = await client.auth.getUser();

    if (error || !data.user) {
      loginForm();
      return;
    }

    const user = data.user;

    const result = await client
      .from("profiles")
      .select("display_name")
      .eq("id", user.id)
      .maybeSingle();

    show(`
      <h2>โปรไฟล์ของฉัน</h2>
      <p id="memberEmail"></p>
      <p>ชื่อโปรไฟล์</p>
      <input id="memberName" maxlength="80"
        placeholder="กรอกชื่อของคุณ">
      <p id="authMessage"></p>
      <button id="saveMember">บันทึกโปรไฟล์</button>
      <button id="logoutMember"
        style="margin-top:15px;background:#333;color:white">
        ออกจากระบบ
      </button>
    `);

    document.getElementById("memberEmail").textContent =
      user.email;

    document.getElementById("memberName").value =
      result.data?.display_name || "";

    const save = document.getElementById("saveMember");

    if (result.error) {
      message("โหลดโปรไฟล์ไม่ได้ กรุณาลองใหม่");
      save.disabled = true;
    }

    save.onclick = async function () {
      const name = document.getElementById(
        "memberName"
      ).value.trim();

      if (!name) {
        message("กรุณากรอกชื่อโปรไฟล์");
        return;
      }

      save.disabled = true;

      try {
        const response = result.data
          ? await client.from("profiles")
              .update({ display_name: name })
              .eq("id", user.id)
              .select("display_name").single()
          : await client.from("profiles")
              .insert({ id: user.id, display_name: name })
              .select("display_name").single();

        if (response.error) {
          message("บันทึกไม่สำเร็จ กรุณาลองใหม่");
          return;
        }

        result.data = response.data;
        message("บันทึกโปรไฟล์ออนไลน์แล้ว");
      } catch (error) {
        message("กรุณาตรวจสอบอินเทอร์เน็ต");
      } finally {
        save.disabled = false;
      }
    };

    document.getElementById("logoutMember").onclick =
      async function () {
        const { error } = await client.auth.signOut({
          scope: "local"
        });

        if (error) {
          message("ออกจากระบบไม่สำเร็จ");
          return;
        }

        loginForm();
      };
  }

  try {
    const response = await fetch("./padshop-config.txt", {
      cache: "no-store"
    });

    if (!response.ok) throw new Error("Missing config");

    const [url, key] = (await response.text())
      .trim().split(/\r?\n/).map(v => v.trim());

    if (!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(url)
        || !key?.startsWith("sb_publishable_")) {
      throw new Error("Invalid config");
    }

    const { createClient } = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );

    client = createClient(url, key);

    window.profile = openProfile;

    client.auth.onAuthStateChange((event, session) => {
      const badge = document.querySelector(".badge");
      if (badge) {
        badge.textContent = session
          ? "สมาชิก"
          : "เข้าสู่ระบบ";
        badge.onclick = openProfile;
        badge.style.cursor = "pointer";
      }
    });
  } catch (error) {
    console.warn("PadShop: ยังเชื่อมต่อระบบสมาชิกไม่ได้");
  }
})();
