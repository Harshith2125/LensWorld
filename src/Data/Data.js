import camera1 from "../assets/camera1.jpg"
import camera2 from "../assets/camera2.jpg"
import camera3 from "../assets/camera3.jpg"
import lense1 from "../assets/lense1.jpg"
import lense2 from "../assets/lense2.avif"
import lense3 from "../assets/lense3.webp"
import tripod1 from "../assets/tripod1.jpeg"
import tripod2 from "../assets/tripod2.png"
import tripod3 from "../assets/tripod3.jpg"
import lighting1 from "../assets/lighting1.avif"
import lighting2 from "../assets/lighting2.jpg"
import lighting3 from "../assets/lighting3.webp"
const products = {
  Cameras: [
    {
      id: 1,
      name: "Canon EOS R6 Mark II",
      price: 189999,
      image: camera1
    },
    {
      id: 2,
      name: "Sony Alpha A7 IV",
      price: 174999,
      image: camera2
    },
    {
      id: 3,
      name: "Nikon Z6 III",
      price: 199999,
      image: camera3
    }
  ],

  Lenses: [
    {
      id: 4,
      name: "Canon RF 50mm f/1.8",
      price: 14999,
      image: lense1
    },
    {
      id: 5,
      name: "Sony FE 85mm f/1.8",
      price: 49999,
      image: lense2
    },
    {
      id: 6,
      name: "Nikon Z 24-70mm f/4",
      price: 64999,
      image: lense3
    }
  ],

  Tripods: [
    {
      id: 7,
      name: "Manfrotto Compact Action",
      price: 8999,
      image: tripod1 
    },
    {
      id: 8,
      name: "DJI RS 4 Gimbal",
      price: 47999,
      image: tripod2
    },
    {
      id: 9,
      name: "Benro Travel Tripod",
      price: 12999,
      image: tripod3
    }
  ],

  Lighting: [
    {
      id: 10,
      name: "Godox SL60IID",
      price: 14999,
      image: lighting1
    },
    {
      id: 11,
      name: "Godox V1 Flash",
      price: 22999,
      image: lighting2
    },
    {
      id: 12,
      name: "Neewer 660 LED Light",
      price: 11999,
      image: lighting3
    }
  ]
};

export default products;
