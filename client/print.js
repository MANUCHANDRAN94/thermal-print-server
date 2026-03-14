async function printTest(){

  const order = {

    orderNo: "A101",

    items: [
      {
        name: "Masala Dosa",
        qty: 2,
        price: 60
      },
      {
        name: "Tea",
        qty: 1,
        price: 15
      },
      {
        name: "Vada",
        qty: 1,
        price: 20
      }
    ],

    total: 155

  }

  await fetch("http://localhost:3001/print",{

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body: JSON.stringify(order)

  })

  alert("Print command sent")

}