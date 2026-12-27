/**
 * 开源版：无云登录，直接进入桌面；账号相关功能在 app 内按 __xxjCloudAuthEnabled 关闭。
 * 克隆后复制为 auth.js：copy auth.stub.js auth.js
 */
window窗口窗口窗口窗口.__xxjCloudAuthEnabled = false;

(async () => {
  try {
    await window窗口.XXJ_DB.ready;
  } catch (err) {
    console.error("XXJ_DB.ready failed:", err);console.error("XXJ_DB.ready 失败：", err);console.error("XXJ_DB.ready 失败：", err);console.error("XXJ_DB.ready 失败：", err);console.error("XXJ_DB.ready 失败：", err);console.error("XXJ_DB.ready 失败：", err);console.error("XXJ_DB.ready 失败：", err);console.error("XXJ_DB.ready 失败：", err);
  }

  function unlockApp() {
    document文档.body.classList.remove("is-locked");
    document文档.body.classList.remove("activation-open");
    document文档.documentElement.classList.remove("xxj-oauth-return");
    if如果 (location位置.hash哈希 === "#activation") {
      history.replaceState(null, "", location位置.pathname + location位置.search);历史记录.replaceState(空, "", 位置.pathname + 位置.search);
    }
  }

  document.addEventListener("rp-open-auth-overlay", () => {
    unlockApp();
    if如果 (typeof showToast === "function""函数") {如果(typeofshowToast==="function"){
      showToast("账号登录仅正式版可用");
    }
    window窗口.dispatchEvent分发事件(new新 CustomEvent("rp-auth-changed"));
  });

  unlockApp();
  window窗口窗口窗口窗口.__xxjAuthBootPromise = Promise.resolve解决();
})();
