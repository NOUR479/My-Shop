import { store } from "./Store";

export function ajoutProd(prod) {
  const exist = store.panier.find((p) => p.produit_id === prod.id);
  if (exist) {
    exist.nb += 1;
  } else {
    store.panier.push({
      produit_id: prod.id,
      prix_uni: prod.price,
      name: prod.name,
      img: prod.image_url,
      nb: 1,
    });
  }

  store.count += 1;
}
export function suppProd(prod) {
  //console.log(prod);
  const index = store.panier.findIndex(
    (item) => item.produit_id === prod.produit_id
  );
  if (index !== -1) {
    store.panier.splice(index, 1);
  }
  store.count -= 1;
  alert("Produit supprimé du panier !");
  // fetch("http://localhost:5000/api/panierProd", {
  //   method: "DELETE",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({
  //     panier_id: prod.panier_id,
  //     produit_id: prod.produit_id,
  //   }),
  // })
  //   .then((res) => res.json())
  //   .then((data) => {
  //     //console.log("Produit supprimé du panier:", data);

  //   })
  //   .catch((error) => {
  //     console.error("Erreur lors de la suppression du panier:", error);
  //   });
}
export function suppTous() {
  store.panier = [];
  store.count = 0;
  alert("Tous les produits ont été supprimés du panier !");
  //   fetch("http://localhost:5000/api/panierProd/suppTous", {
  //     method: "DELETE",
  //     headers: { "Content-Type": "application/json" },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       //console.log("Tous les produits supprimés du panier:", data);
  //     })
  //     .catch((error) => {
  //       console.error(
  //         "Erreur lors de la suppression de tous les produits du panier:",
  //         error
  //       );
  //     });
}
