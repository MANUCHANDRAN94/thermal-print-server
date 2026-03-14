const express = require("express")
const cors = require("cors")
const bodyParser = require("body-parser")

const printerService = require("./services/printerService")

const app = express()

app.use(cors())
app.use(bodyParser.json())

app.post("/print", async (req, res) => {

  try {

    const order = req.body

    await printerService.print(order)

    res.json({
      status: "success"
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      status: "error",
      message: error.message
    })

  }

})

app.listen(3001, () => {

  console.log("Thermal Printer Server Running")
  console.log("http://localhost:3001")

})