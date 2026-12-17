"use strict";
if ((location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")&&"serviceWorker" in navigator) {
 navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Offline setup unavailable:",err));
}
