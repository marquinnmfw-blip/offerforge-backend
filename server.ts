import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const offers = [
  {
    id: 1,
    title: "Smartphone Galaxy Pro Max",
    price: 2499.90,
    priceText: "R$ 2.499,90",
    category: "Eletrônicos",
    rating: 4.5,
    link: "#",
    image: "https://meu-servidor.com/imagens/galaxy.jpg"

  },
  {
    id: 2,
    title: "Notebook Ultra Slim 15\"",
    price: 3999.90,
    priceText: "R$ 3.999,90",
    category: "Eletrônicos",
    rating: 4.8,
    link: "#",
    image: "https://via.placeholder.com/300?text=Notebook"
  }
];

app.get("/offers", (req, res) => {
  res.json(offers);
});

app.get("/", (req, res) => {
  res.send("OfferForge API funcionando! 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🔥 Backend OfferForge rodando na porta ${PORT}`)
);

