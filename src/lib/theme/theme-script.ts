export const THEME_STORAGE_KEY = "avaliacao-atitudinal:theme";
export const DARK_QUERY = "(prefers-color-scheme: dark)";

export const themeScript = `(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}try{if(t!=="light"&&t!=="dark")t=matchMedia(${JSON.stringify(DARK_QUERY)}).matches?"dark":"light";d.dataset.theme=t}catch(e){d.dataset.theme="light"}})()`;
