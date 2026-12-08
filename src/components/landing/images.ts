// Photos optimisées par scripts/optimize-images.mjs (sources dans /images)
import logo from "@/assets/logo.png";
import productBullet from "@/assets/product-bullet-dual-light.jpg";
import productDome from "@/assets/product-dome-dual-light.jpg";
import productKit from "@/assets/product-kit-xvr-4ch.jpg";
import productIntercom from "@/assets/product-visiophone.jpg";
import store from "@/assets/store.jpg";
import workCabinet from "@/assets/work-cabinet-monitor.jpg";
import workPower from "@/assets/work-cabinet-power.jpg";
import workControl from "@/assets/work-control-screen.jpg";
import workWall from "@/assets/work-wall-cabinet.jpg";

export const images = {
  logo,
  store,
  workControl,
  workCabinet,
  workWall,
  workPower,
  productKit,
  productBullet,
  productDome,
  productIntercom,
};

export const sectionIds = {
  services: "prestations",
  products: "produits",
  works: "realisations",
  contact: "contact",
} as const;
