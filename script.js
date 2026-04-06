let movies = [
  {
    name: "avatar",
    summary:
      " Jake, a paraplegic marine, replaces his brother on the Na'vi-inhabited Pandora for a corporate mission. He is accepted by the natives as one of their own, but he must decide where his loyalties lie.",
    img: "https://i.pinimg.com/736x/8b/2f/a6/8b2fa6fb94810cd0d335b479896f7fc8.jpg",
    budget: "23.7 crores USD",
    boxOffice: " $882.5 million",
  },
  {
    name: "avatar: the way of waters",
    summary:
      " Jake Sully and Ney'tiri have formed a family and are doing everything to stay together. However, they must leave their home and explore the regions of Pandora. When an ancient threat resurfaces, Jake must fight a difficult war against the humans.",
    img: "https://m.media-amazon.com/images/I/71LRjSVXCGL._AC_UF1000,1000_QL80_.jpg",
    budget: "23.7 crores USD",
    boxOffice: "",
  },
  {
    name: "Miss Peregrine's Home for Peculiar Children",
    summary:
      " A young boy named Jake discovers a house full of children with supernatural powers run by Miss Peregrine. Soon, he must help protect their home from terrifying enemies called Hollowgasts.",
    img: "https://upload.wikimedia.org/wikipedia/en/7/74/Miss_Peregrine_Film_Poster.jpg",
    budget: "$110 million",
    boxOffice: "",
  },
  {
    name: "Harry Potter and the Philosopher's Stone",
    summary:
      " Harry Potter, an eleven-year-old orphan, discovers that he is a wizard and is invited to study at Hogwarts. Even as he escapes a dreary life and enters a world of magic, he finds trouble awaiting him.",
    img: "https://musicart.xboxlive.com/7/5dbd5100-0000-0000-0000-000000000002/504/image.jpg?w=1920&h=1080",
    budget: "125 million USD",
    boxOffice: "",
  },
  {
    name: "Harry Potter and the Chamber of Secrets",
    summary:
      " A house-elf warns Harry against returning to Hogwarts, but he decides to ignore it. When students and creatures at the school begin to get petrified, Harry finds himself surrounded in mystery.",
    img: "https://images.moviesanywhere.com/51d05e3bd56acb23ba41a4db49633d98/743b4280-5ea4-4468-8d63-d565d480bee2.jpg",
    budget: "10 crores USD",
    boxOffice: "",
  },
];

// for (let i = 0; i <= movies.length; i++) {
const allCardsDiv = document.getElementById("all-cards");

for (let i = 0; i <= movies.length; i++) {
  const cardDiv = document.createElement("div");
  cardDiv.className = "card";

  cardDiv.innerHTML = `
 <div class="card-image">
          <img
            src="${movies[i].img}"
            alt=""
          />
        </div>
        <div class="card-text">
          <h3>${movies[i].name}</h3>
           <p><span class="bold">Budget:</span> <span>${movies[i].budget}</span></p>
        </div>`;

  console.log(movies[i].name);

  allCardsDiv.appendChild(cardDiv);
}

/* 
            <p>
           ${movies[i].summary}</p> */

          //  <p><span class="bold">Box office:</span> <span>${movies[i].budget}</span></p>