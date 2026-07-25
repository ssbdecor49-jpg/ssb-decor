function App(){

const services=[
{
title:"Modular Kitchen",
img:"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500"
},
{
title:"Luxury Bedroom",
img:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
},
{
title:"TV Unit Design",
img:"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500"
}
];

return(
<div>

<header>
<h2>SSB DECOR</h2>

<nav>
<a href="#">Home</a>
<a href="#">Services</a>
<a href="#">Gallery</a>
<a href="#">Contact</a>
</nav>

</header>

<section className="hero">

<div>

<h1>Luxury Interior Design</h1>

<p>Beautiful Home Interior Solutions</p>

<button onClick={contactMessage}>
Contact Us
</button>

</div>

</section>

<section className="services">

<h2>Our Services</h2>

<div className="cards">

{
services.map((item,index)=>

<div className="card" key={index}>

<img src={item.img}/>

<h3>{item.title}</h3>

<p>
Premium Interior Design for Home and Office.
</p>

</div>

)
}

</div>

</section>

<footer>

<h3>SSB DECOR</h3>

<p>📞 8050598983</p>

<p>KPHB | Nizampet</p>

</footer>

</div>
);
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);