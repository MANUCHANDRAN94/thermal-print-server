module.exports = function(order){

  return function(printer){

    printer
      .align("CT")
      .style("B")
      .size(2,2)
      .text("GOWRI SHANKAR CAFE")
      .size(1,1)
      .text("------------------------------")
      .align("LT")

      .text("Order : " + order.orderNo)
      .text("Date  : " + new Date().toLocaleString())
      .text("------------------------------")

    order.items.forEach(item => {

      printer
        .style("B")
        .text(item.name)
        .style("NORMAL")
        .text(item.qty + " x " + item.price)

    })

    printer
      .text("------------------------------")
      .style("B")
      .text("TOTAL : ₹" + order.total)

      .text("")
      .align("CT")
      .text("Thank You Visit Again")

      .text("")
      .cut()
      .close()

  }

}