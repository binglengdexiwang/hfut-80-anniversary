// Firebase配置
const firebaseConfig = {
  apiKey: "AIzaSyAP6ngjs_h6tHyp6zT29NEV9WSPbwSQNbY",
  authDomain: "hfut80anniversary.firebaseapp.com",
  databaseURL: "https://hfut80anniversary-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hfut80anniversary",
  storageBucket: "hfut80anniversary.firebasestorage.app",
  messagingSenderId: "1074304771021",
  appId: "1:1074304771021:web:b8da99471f20376b611a84"
};

// 初始化Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// 导出数据库实例
window.firebaseDatabase = database;