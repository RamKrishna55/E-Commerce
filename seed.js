const mongoose=require('mongoose');

const Product=require('./models/Product')

const products=[
    {
        name:"Iphone 14pro",
        img:"https://iplanet.one/cdn/shop/files/iPhone_14_Purple_PDP_Image_Position-1A__WWEN.jpg?v=1691142418",
        price:130000,
        desc:"very costly"
    },
    {
        name:"Macbook m2 pro",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTANt0fme8Hucrb-cSgi8taOuzDRwHZ57mtdg&s",
        price:250000,

        desc:"expencive than preivious"
    },
    {
        name:"i watch",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuihrR1GqNaenC_2gyQ3D1guoTtB_o31Jlyg&s",
        price:89716,
        desc:"it is a apple watch"
    },
    {
        name:"ipad pro",
        img:"https://m.media-amazon.com/images/I/61Gy33Y9snL.jpg",
        price:119900,
        desc:"it is a pad"
    },
    {
        name:"airpods pro",
        img:"https://inventstore.in/staging/wp-content/uploads/2023/05/airpods-pro-2nd-gen.webp",
        price:56900,
        desc:"bs bajna chiye ganna"
    }
]

async function seedDB(){
    await Product.insertMany(products);
    console.log("data seeded successfully");
}

module.exports=seedDB;