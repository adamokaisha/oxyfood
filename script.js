const firebaseConfig = {
  apiKey: "AIzaSyA9hlqqNbT64CqO5Y3nZE0HG0iOrmwjp1M",
  authDomain: "goo-green-restaurant-dfb12.firebaseapp.com",
  projectId: "goo-green-restaurant-dfb12",
  storageBucket: "goo-green-restaurant-dfb12.firebasestorage.app",
  messagingSenderId: "587004470655",
  appId: "1:587004470655:web:07967f6becaf982db2e64a"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

console.log("Goo Green System Running");

/* -------------------------
   ORDER SYSTEM (PHASE C)
--------------------------*/
function order(item){

  const name = prompt("Enter your name:");
  const phone = prompt("Enter your phone number:");

  if(!name || !phone){
    alert("Order cancelled");
    return;
  }

  const orderData = {
    item: item,
    name: name,
    phone: phone,
    time: new Date()
  };

  db.collection("orders").add(orderData)
    .then(() => {
      alert("Order placed successfully!");
    })
    .catch(err => {
      console.log(err);
      alert("Error placing order");
    });
}