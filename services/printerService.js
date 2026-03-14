const escpos = require("escpos")
escpos.USB = require("escpos-usb")

const buildReceipt = require("../utils/receiptBuilder")

exports.print = async function(order){

  return new Promise((resolve,reject)=>{

    try{

      const device = new escpos.USB()
      const printer = new escpos.Printer(device)

      device.open(function(){

        const receipt = buildReceipt(order)

        receipt(printer)

        resolve()

      })

    }catch(err){

      reject(err)

    }

  })

}