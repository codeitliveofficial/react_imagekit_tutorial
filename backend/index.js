const express = require("express");
const ImageKit = require("@imagekit/nodejs");
const dotenv = require("dotenv");
const axios = require("axios");
const cors = require("cors");

const app = express();
const port = 3000;
dotenv.config();
app.use(cors());

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-Width, Content-Type, Accept"
  );
  next();
});

app.get("/auth", function (req, res) {
  const { token, expire, signature } =
    client.helper.getAuthenticationParameters();

  res.send({
    token,
    expire,
    signature,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  });
});

app.get("/fetchAllImages", async (req, res) => {
  try {
    const { data } = await axios.get(
      "https://api.imagekit.io/v1/files?path=ecommerce",
      {
        headers: {
          Accept: "application/json",
          Authorization: `Basic ${Buffer.from(
            process.env.IMAGEKIT_PRIVATE_KEY + ":"
          ).toString("base64")}`,
        },
      }
    );

    res.send(data);
  } catch (err) {
    console.log(err);
  }
});

app.delete("/delete/:fileId", async (req, res) => {
  const { fileId } = req.params;

  try {
    await axios.delete(`https://api.imagekit.io/v1/files/${fileId}`, {
      headers: {
        Accept: "application/json",
        Authorization: `Basic ${Buffer.from(
          process.env.IMAGEKIT_PRIVATE_KEY + ":"
        ).toString("base64")}`,
      },
    });
    res.send("File Deleted successfully");
  } catch (err) {
    res.send("Something went wrong");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
