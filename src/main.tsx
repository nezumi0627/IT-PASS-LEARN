import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/IT-PASS-LEARN/sw.js").catch(() => {
      // 開発環境やローカルパスでは登録に失敗することがあるため、本番動作を優先する。
    });
  });
}
